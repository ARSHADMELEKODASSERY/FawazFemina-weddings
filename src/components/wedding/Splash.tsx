import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE, haptic } from "@/lib/wedding-utils";
import { FloralCorner } from "./FloralLayer";

export function Monogram({ size = 160 }: { size?: number }) {
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#E6CB8A" /><stop offset=".5" stopColor="#C6A15B" /><stop offset="1" stopColor="#9C7A34" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="none" stroke="url(#g)" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="44.5" fill="none" stroke="url(#g)" strokeWidth="0.3" />
      </svg>
      <span className="foil font-script leading-none" style={{ fontSize: size * 0.32 }}>
        {wedding.monogram.groom}
        <span className="mx-0.5 font-display italic" style={{ fontSize: size * 0.16 }}>&amp;</span>
        {wedding.monogram.bride}
      </span>
    </div>
  );
}

export function Splash({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const open = () => {
    if (opening) return;
    haptic();
    setOpening(true);
    onOpen();
    setTimeout(() => setGone(true), 2200);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[70] mx-auto max-w-[1200px] overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Double doors */}
          {(["left", "right"] as const).map((side) => (
            <motion.div
              key={side}
              className={`absolute top-0 h-full w-1/2 bg-ivory ${side === "left" ? "left-0 border-r" : "right-0 border-l"} border-gold/50`}
              animate={opening ? { x: side === "left" ? "-100%" : "100%" } : { x: 0 }}
              transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
            />
          ))}

          <motion.button
            type="button"
            onClick={open}
            aria-label={wedding.splash.prompt}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 px-6 py-8 sm:gap-8"
            animate={opening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          >
            {(["tl", "tr", "bl", "br"] as const).map((p, i) => (
              <motion.div
                key={p}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={opening ? { opacity: 0, scale: 1.4 } : { opacity: 1, scale: 1 }}
                transition={{ duration: opening ? 1.2 : 1.6, delay: opening ? 0 : 0.2 + i * 0.1, ease: EASE }}
              >
                <FloralCorner pos={p} size="w-36 sm:w-48 lg:w-72" />
              </motion.div>
            ))}

            <motion.p className="label-caps text-muted-foreground" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1, ease: EASE }}>
              {wedding.splash.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={opening ? { scale: 2.4, opacity: 0 } : { opacity: 1, scale: 1 }}
              transition={{ duration: opening ? 1.2 : 1.4, delay: opening ? 0 : 0.4, ease: EASE }}
            >
              <Monogram size={170} />
            </motion.div>
            <motion.span
              className="label-caps text-gold-deep"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: 1.2 }}
            >
              {wedding.splash.prompt}
            </motion.span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
