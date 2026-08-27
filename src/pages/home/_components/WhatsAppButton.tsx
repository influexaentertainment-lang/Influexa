import { motion } from "motion/react";
import { useMutation } from "@tanstack/react-query";
import { popupsApi } from "@/lib/api/popups";
import { useNotificationSound } from "@/hooks/use-notification-sound";

const WA_URL =
  "https://wa.me/919238141488?text=Hi%20Influexa%20Team%2C%0AI%20would%20like%20to%20discuss%20an%20influencer%20marketing%20campaign.";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white shrink-0">
      <path d="M16 2C8.28 2 2 8.28 2 16c0 2.44.65 4.73 1.78 6.72L2 30l7.48-1.76A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.4a11.37 11.37 0 01-5.8-1.58l-.42-.25-4.44 1.04 1.07-4.33-.28-.44A11.38 11.38 0 014.6 16C4.6 9.7 9.7 4.6 16 4.6S27.4 9.7 27.4 16 22.3 27.4 16 27.4zm6.25-8.5c-.34-.17-2.02-1-2.34-1.11-.32-.11-.55-.17-.78.17-.23.34-.9 1.11-1.1 1.34-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.01-1.9-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59-.2-.01-.43-.01-.66-.01-.23 0-.6.09-.91.43-.32.34-1.2 1.17-1.2 2.86s1.23 3.32 1.4 3.55c.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.13.66-.1 2.02-.83 2.3-1.62.29-.79.29-1.47.2-1.62-.08-.14-.32-.23-.66-.4z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const trackEventMutation = useMutation({
    mutationFn: ({ eventType, source }: { eventType: "view" | "submit" | "whatsapp" | "close"; source?: string }) =>
      popupsApi.trackEvent(eventType, source),
  });
  const playSound = useNotificationSound();

  const handleClick = () => {
    playSound();
    trackEventMutation.mutateAsync({ eventType: "whatsapp", source: "floating_button" }).catch(() => {});
    window.open(WA_URL, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] shadow-2xl cursor-pointer"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring — sits behind the content, doesn't affect its layout */}
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366] -z-10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <WhatsAppIcon />
      <span className="text-white text-sm font-bold hidden sm:block whitespace-nowrap">WhatsApp Us</span>
    </motion.button>
  );
}
