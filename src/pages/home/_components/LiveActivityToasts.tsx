import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

const ACTIVITIES = [
  { icon: "🔥", text: "New Brand Enquiry from Delhi NCR" },
  { icon: "🎯", text: "Campaign Started by FMCG Brand" },
  { icon: "🚀", text: "Influencer Collaboration Request Received" },
  { icon: "⭐", text: "New Creator Joined Network" },
  { icon: "📊", text: "ROI Report shared with a Fashion Brand" },
  { icon: "🎬", text: "New Reel Campaign launched in Mumbai" },
  { icon: "💼", text: "Brand Partnership confirmed in Lucknow" },
];

type Toast = { id: number; icon: string; text: string };

function getRandomActivity() {
  return ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)];
}

function getRandomDelay() {
  // 30–60 seconds
  return 30000 + Math.random() * 30000;
}

export default function LiveActivityToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = { current: 0 };

  const showToast = useCallback(() => {
    const activity = getRandomActivity();
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-2), { id, ...activity }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  useEffect(() => {
    // Initial delay before first toast: 15s
    const initial = setTimeout(() => {
      showToast();
      const schedule = () => {
        const t = setTimeout(() => {
          showToast();
          schedule();
        }, getRandomDelay());
        return t;
      };
      schedule();
    }, 15000);

    return () => clearTimeout(initial);
  }, [showToast]);

  return (
    <div className="fixed bottom-24 left-4 z-40 space-y-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: -80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -60, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex items-center gap-3 bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-2xl max-w-[260px]"
          >
            <span className="text-lg shrink-0">{toast.icon}</span>
            <span className="text-xs text-white/90 font-medium leading-tight">{toast.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
