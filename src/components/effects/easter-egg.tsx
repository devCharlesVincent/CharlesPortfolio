"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function EasterEgg() {
  const [, setProgress] = useState<string[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    console.log(
      "%cLooking under the hood? 👀",
      "font-size: 16px; font-weight: bold; color: #00D4FF;"
    );
    console.log(
      "%cHi, I'm Charles — thanks for checking the console. Let's connect: areola.charlesvincent.ucu.cpe@gmail.com",
      "font-size: 13px; color: #7F5AF0;"
    );
    console.log("%cTip: try the Konami code ↑ ↑ ↓ ↓ ← → ← → b a", "font-size: 12px; color: #33F3FF;");

    const handler = (e: KeyboardEvent) => {
      setProgress((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length);
        if (next.length === KONAMI.length && next.every((k, i) => k === KONAMI[i])) {
          setVisible(true);
          setTimeout(() => setVisible(false), 3200);
          return [];
        }
        return next;
      });
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          className="glow-border fixed bottom-6 left-1/2 z-[300] -translate-x-1/2 rounded-2xl border border-border-subtle bg-surface/90 px-6 py-4 text-center shadow-2xl backdrop-blur"
          role="status"
        >
          <p className="font-display text-sm font-semibold text-gradient">You found the easter egg 🎉</p>
          <p className="mt-1 text-xs text-muted">Thanks for exploring — that curiosity is exactly what I look for.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
