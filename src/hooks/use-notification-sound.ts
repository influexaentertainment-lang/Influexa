import { useCallback, useRef } from "react";

// Generates a soft premium notification tone using Web Audio API
function createNotificationSound(ctx: AudioContext, volume: number) {
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
  gainNode.connect(ctx.destination);

  // Two oscillators for a soft chime
  const freqs = [880, 1100];
  freqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.05);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.9, ctx.currentTime + 0.5);
    osc.connect(gainNode);
    osc.start(ctx.currentTime + i * 0.05);
    osc.stop(ctx.currentTime + 0.65);
  });
}

export function useNotificationSound() {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const play = useCallback(() => {
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume().then(() => createNotificationSound(ctx, 0.2));
      } else {
        createNotificationSound(ctx, 0.2);
      }
    } catch {
      // Silently fail if audio not supported
    }
  }, []);

  return play;
}
