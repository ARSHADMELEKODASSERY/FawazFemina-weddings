import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE, haptic } from "@/lib/wedding-utils";
import { FloralCorner } from "./FloralLayer";

export function Monogram({ size = 160 }: { size?: number }) {
  const id = useId().replace(/:/g, "");
  const gradient = `${id}-gold`;
  const mask = `${id}-letters`;
  const letters = (
    <text x="120" y="120" textAnchor="middle" dominantBaseline="central" textLength="110" lengthAdjust="spacingAndGlyphs" className="monogram-letters">
      <tspan>{wedding.monogram.groom}</tspan><tspan dx="10" className="monogram-amp">&amp;</tspan><tspan dx="10">{wedding.monogram.bride}</tspan>
    </text>
  );
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 240 240" className="monogram-svg h-full w-full overflow-visible" role="img" aria-label={`${wedding.monogram.groom} & ${wedding.monogram.bride}`}>
        <defs>
          <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--gold-light)" /><stop offset=".5" stopColor="var(--gold)" /><stop offset="1" stopColor="var(--gold-foil-deep)" />
          </linearGradient>
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240"><g className="monogram-mask">{letters}</g></mask>
        </defs>
        <circle cx="120" cy="120" r="110" fill="none" stroke={`url(#${gradient})`} strokeWidth="1.5" />
        <circle cx="120" cy="120" r="102" fill="none" stroke={`url(#${gradient})`} strokeWidth="0.75" />
        <g fill={`url(#${gradient})`}>{letters}</g>
        <g mask={`url(#${mask})`}><rect x="-70" y="65" width="40" height="110" className="monogram-highlight" /></g>
      </svg>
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
              className={`absolute top-0 h-full w-1/2 bg-ivory ${side === "left" ? "left-0" : "right-0"}`}
              animate={opening ? { x: side === "left" ? "-100%" : "100%" } : { x: 0 }}
              transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
            />
          ))}

          <motion.div className="pointer-events-none absolute left-1/2 top-0 z-[1] h-full w-px bg-gold" initial={{ opacity: 0.4 }} animate={{ opacity: opening ? 0 : 0.4 }} transition={{ duration: 0.7 }} />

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

            <motion.p className="label-caps relative z-10 bg-ivory px-3 text-muted-foreground" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1, ease: EASE }}>
              {wedding.splash.subtitle}
            </motion.p>
            <motion.div className="relative z-10 rounded-full bg-ivory"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={opening ? { scale: 2.4, opacity: 0 } : { opacity: 1, scale: 1 }}
              transition={{ duration: opening ? 1.2 : 1.4, delay: opening ? 0 : 0.4, ease: EASE }}
            >
              <Monogram size={170} />
            </motion.div>
            <motion.span
              className="label-caps relative z-10 bg-ivory px-3 text-gold-deep"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.98, 1, 0.98] }}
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
