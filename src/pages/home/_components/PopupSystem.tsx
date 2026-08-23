import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Rocket, MessageCircle } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { popupsApi } from "@/lib/api/popups.ts";
import { leadsApi } from "@/lib/api/leads.ts";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { useNotificationSound } from "@/hooks/use-notification-sound.ts";
import { toast } from "sonner";

const STORAGE_KEY = "influexa_popup_last_shown";
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

type PopupType = "timed" | "exit" | null;

function canShowPopup() {
  try {
    const last = localStorage.getItem(STORAGE_KEY);
    if (!last) return true;
    return Date.now() - Number(last) > COOLDOWN_MS;
  } catch {
    return true;
  }
}

function markShown() {
  try { localStorage.setItem(STORAGE_KEY, String(Date.now())); } catch { /* noop */ }
}

type FormState = { name: string; company: string; phone: string; email: string; budget: string };
const EMPTY_FORM: FormState = { name: "", company: "", phone: "", email: "", budget: "" };

const BUDGET_OPTIONS = [
  "Under ₹50K",
  "₹50K – ₹2L",
  "₹2L – ₹10L",
  "₹10L – ₹50L",
  "₹50L+",
];

export default function PopupSystem() {
  const { data: settings } = useQuery({ queryKey: ["popups", "settings"], queryFn: popupsApi.getSettings });
  const submitLeadMutation = useMutation({ mutationFn: leadsApi.submitLead });
  const trackEventMutation = useMutation({
    mutationFn: ({ eventType, source }: { eventType: "view" | "submit" | "whatsapp" | "close"; source?: string }) =>
      popupsApi.trackEvent(eventType, source),
  });
  const playSound = useNotificationSound();

  const [popupType, setPopupType] = useState<PopupType>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const exitBound = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openPopup = (type: PopupType) => {
    setPopupType(type);
    markShown();
    playSound();
    trackEventMutation.mutateAsync({ eventType: "view", source: type ?? undefined }).catch(() => {});
  };

  // Timed popup
  useEffect(() => {
    if (!settings?.enabled) return;
    if (!canShowPopup()) return;
    const delay = (settings.delaySeconds ?? 5) * 1000;
    timerRef.current = setTimeout(() => openPopup("timed"), delay);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings?.enabled, settings?.delaySeconds]);

  // Exit intent popup
  useEffect(() => {
    if (!settings?.exitIntentEnabled) return;
    if (exitBound.current) return;
    exitBound.current = true;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && popupType === null && !submitted) {
        openPopup("exit");
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings?.exitIntentEnabled, popupType, submitted]);

  const closePopup = () => {
    trackEventMutation.mutateAsync({ eventType: "close", source: popupType ?? undefined }).catch(() => {});
    setPopupType(null);
    setSubmitted(false);
    setForm(EMPTY_FORM);
  };

  const handleWhatsApp = () => {
    playSound();
    trackEventMutation.mutateAsync({ eventType: "whatsapp", source: popupType ?? undefined }).catch(() => {});
    window.open(
      "https://wa.me/919238141488?text=Hi%20Influexa%20Team%2C%0AI%20would%20like%20to%20discuss%20an%20influencer%20marketing%20campaign.",
      "_blank"
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill in Name, Email, and Phone.");
      return;
    }
    setLoading(true);
    try {
      await submitLeadMutation.mutateAsync({
        contactPerson: form.name,
        companyName: form.company || "—",
        email: form.email,
        phone: form.phone,
        budget: form.budget,
        source: "popup",
      });
      trackEventMutation.mutateAsync({ eventType: "submit", source: popupType ?? undefined }).catch(() => {});
      playSound();
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!settings) return null;

  const isExit = popupType === "exit";

  return (
    <AnimatePresence>
      {popupType && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) closePopup(); }}
        >
          <motion.div
            key="popup"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(15,10,30,0.97) 0%, rgba(30,10,60,0.97) 100%)",
              border: "1px solid rgba(139,92,246,0.35)",
              backdropFilter: "blur(24px)",
            }}
          >
            {/* Purple glow top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-violet-500" />

            {/* Close button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-7">
              {submitted ? (
                // ── Success State ──
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto">
                    <span className="text-3xl">✅</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Thank You!</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Our team will contact you within 24 hours regarding your campaign requirements.
                  </p>
                  <Button
                    onClick={closePopup}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold"
                  >
                    Close
                  </Button>
                </motion.div>
              ) : isExit ? (
                // ── Exit Intent ──
                <div className="text-center space-y-5">
                  <div className="text-4xl">✋</div>
                  <h3 className="text-2xl font-black text-white">{settings.exitIntentTitle}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{settings.exitIntentText}</p>
                  <Button
                    onClick={() => setPopupType("timed")}
                    className="w-full bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold py-3"
                  >
                    {settings.exitIntentCta}
                  </Button>
                  <button onClick={closePopup} className="text-white/30 hover:text-white/60 text-xs cursor-pointer transition-colors">
                    No thanks, I'll pass
                  </button>
                </div>
              ) : (
                // ── Main Popup ──
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-violet-400">
                    <Rocket className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Influexa</span>
                  </div>
                  <h3 className="text-2xl font-black text-white leading-tight">{settings.title}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{settings.text}</p>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <Input
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-violet-500"
                      required
                    />
                    <Input
                      placeholder="Company Name"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-violet-500"
                    />
                    <Input
                      placeholder="Phone Number *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-violet-500"
                      required
                    />
                    <Input
                      placeholder="Email Address *"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-violet-500"
                      required
                    />
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full rounded-md bg-white/5 border border-white/10 text-white/70 text-sm px-3 py-2 focus:outline-none focus:border-violet-500"
                    >
                      <option value="">Campaign Budget</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b} className="bg-gray-900">{b}</option>
                      ))}
                    </select>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold py-3"
                    >
                      {loading ? "Submitting..." : settings.cta1Label}
                    </Button>
                  </form>

                  {settings.cta2Label && (
                    <button
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#25D366]/40 text-[#25D366] text-sm font-semibold hover:bg-[#25D366]/10 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {settings.cta2Label}
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
