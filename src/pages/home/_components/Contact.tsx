import { useState } from "react";
import { motion } from "motion/react";
import { useMutation } from "@tanstack/react-query";
import { leadsApi } from "@/lib/api/leads.ts";
import { contactsApi } from "@/lib/api/contacts.ts";
import { toast } from "sonner";

type TabKey = "brand" | "influencer";

export default function Contact() {
  const [tab, setTab] = useState<TabKey>("brand");

  // Brand/Lead form state
  const [brand, setBrand] = useState({
    companyName: "", contactPerson: "", email: "", phone: "", budget: "", requirement: "", campaignObjective: ""
  });
  const [brandLoading, setBrandLoading] = useState(false);

  // Influencer form state
  const [inf, setInf] = useState({ name: "", email: "", phone: "", instagram: "", youtube: "", niche: "", followers: "", message: "" });
  const [infLoading, setInfLoading] = useState(false);

  const submitLeadMutation = useMutation({ mutationFn: leadsApi.submitLead });
  const submitInfluencerMutation = useMutation({ mutationFn: contactsApi.submitInfluencerApplication });

  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.companyName || !brand.contactPerson || !brand.email) {
      toast.error("Company name, contact person, and email are required.");
      return;
    }
    setBrandLoading(true);
    try {
      await submitLeadMutation.mutateAsync({
        companyName: brand.companyName,
        contactPerson: brand.contactPerson,
        email: brand.email,
        phone: brand.phone || undefined,
        budget: brand.budget || undefined,
        requirement: brand.requirement || undefined,
        campaignObjective: brand.campaignObjective || undefined,
        source: "website",
      });
      toast.success("Inquiry sent! We'll get back to you within 24 hours.");
      setBrand({ companyName: "", contactPerson: "", email: "", phone: "", budget: "", requirement: "", campaignObjective: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBrandLoading(false);
    }
  };

  const handleInfSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inf.name || !inf.email) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setInfLoading(true);
    try {
      await submitInfluencerMutation.mutateAsync({
        ...inf,
        phone: inf.phone || undefined,
        instagram: inf.instagram || undefined,
        youtube: inf.youtube || undefined,
        niche: inf.niche || undefined,
        followers: inf.followers || undefined,
        message: inf.message || undefined,
      });
      toast.success("Application submitted! Our team will review and reach out.");
      setInf({ name: "", email: "", phone: "", instagram: "", youtube: "", niche: "", followers: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setInfLoading(false);
    }
  };

  const inputCls = "w-full px-4 py-3 rounded-xl bg-input border border-border/60 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all";
  const labelCls = "block text-xs font-bold text-muted-foreground mb-1.5 uppercase tracking-wide";

  return (
    <section className="py-12" id="contact">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Get in Touch
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-10 text-balance"
        >
          Let's Build Something Iconic
        </motion.h2>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-secondary/50 border border-border/50 mb-8 w-fit">
          {(["brand", "influencer"] as TabKey[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "brand" ? "Brand Inquiry" : "Join as Influencer"}
            </button>
          ))}
        </div>

        {tab === "brand" ? (
          <motion.form
            key="brand"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleBrandSubmit}
            className="space-y-5 p-8 rounded-2xl border border-border/50 bg-card/40"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Company Name *</label>
                <input className={inputCls} placeholder="Acme Corp" value={brand.companyName} onChange={(e) => setBrand({ ...brand, companyName: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Your Name *</label>
                <input className={inputCls} placeholder="John Smith" value={brand.contactPerson} onChange={(e) => setBrand({ ...brand, contactPerson: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Email *</label>
                <input type="email" className={inputCls} placeholder="you@company.com" value={brand.email} onChange={(e) => setBrand({ ...brand, email: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input className={inputCls} placeholder="+91 98765 43210" value={brand.phone} onChange={(e) => setBrand({ ...brand, phone: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Campaign Budget</label>
                <select className={inputCls} value={brand.budget} onChange={(e) => setBrand({ ...brand, budget: e.target.value })}>
                  <option value="">Select budget range</option>
                  <option value="Under ₹1 Lakh">Under ₹1 Lakh</option>
                  <option value="₹1L – ₹5L">₹1L – ₹5L</option>
                  <option value="₹5L – ₹20L">₹5L – ₹20L</option>
                  <option value="₹20L+">₹20L+</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Campaign Objective</label>
                <select className={inputCls} value={brand.campaignObjective} onChange={(e) => setBrand({ ...brand, campaignObjective: e.target.value })}>
                  <option value="">Select objective</option>
                  <option value="Brand Awareness">Brand Awareness</option>
                  <option value="Product Launch">Product Launch</option>
                  <option value="Lead Generation">Lead Generation</option>
                  <option value="Sales & Conversions">Sales {"&"} Conversions</option>
                  <option value="Event Promotion">Event Promotion</option>
                  <option value="Movie / Music Promotion">Movie / Music Promotion</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelCls}>Tell Us About Your Campaign</label>
              <textarea rows={4} className={inputCls} placeholder="Describe your campaign goals, target audience, and timeline..." value={brand.requirement} onChange={(e) => setBrand({ ...brand, requirement: e.target.value })} />
            </div>
            <button
              type="submit"
              disabled={brandLoading}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all disabled:opacity-60 cursor-pointer shadow-[0_0_20px_oklch(0.65_0.28_300/0.3)]"
            >
              {brandLoading ? "Sending..." : "Send Brand Inquiry"}
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="influencer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleInfSubmit}
            className="space-y-5 p-8 rounded-2xl border border-border/50 bg-card/40"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Full Name *</label>
                <input className={inputCls} placeholder="John Smith" value={inf.name} onChange={(e) => setInf({ ...inf, name: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Email *</label>
                <input type="email" className={inputCls} placeholder="you@gmail.com" value={inf.email} onChange={(e) => setInf({ ...inf, email: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Phone</label>
                <input className={inputCls} placeholder="+91 98765 43210" value={inf.phone} onChange={(e) => setInf({ ...inf, phone: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Niche / Category</label>
                <input className={inputCls} placeholder="Fashion, Tech, Food..." value={inf.niche} onChange={(e) => setInf({ ...inf, niche: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Instagram Handle</label>
                <input className={inputCls} placeholder="@yourhandle" value={inf.instagram} onChange={(e) => setInf({ ...inf, instagram: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>YouTube Channel</label>
                <input className={inputCls} placeholder="youtube.com/yourchannel" value={inf.youtube} onChange={(e) => setInf({ ...inf, youtube: e.target.value })} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Total Followers</label>
              <input className={inputCls} placeholder="e.g. 150K" value={inf.followers} onChange={(e) => setInf({ ...inf, followers: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Tell us about yourself</label>
              <textarea rows={3} className={inputCls} placeholder="Share your content style, audience demographics, past collaborations..." value={inf.message} onChange={(e) => setInf({ ...inf, message: e.target.value })} />
            </div>
            <button
              type="submit"
              disabled={infLoading}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all disabled:opacity-60 cursor-pointer shadow-[0_0_20px_oklch(0.65_0.28_300/0.3)]"
            >
              {infLoading ? "Submitting..." : "Apply to Join Our Roster"}
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
