import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE, partsInTz } from "@/lib/wedding-utils";
import { florals } from "./FloralLayer";

function ScriptName({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="foil block break-words font-script text-5xl leading-[1.1] min-[375px]:text-6xl sm:text-7xl lg:text-8xl"
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0)", opacity: 0.2 }}
      animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      transition={{ duration: 1.8, delay, ease: [0.65, 0, 0.35, 1] }}
    >
      {text}
    </motion.span>
  );
}

export function Hero({ start }: { start: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const back = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 130]);
  const front = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 220]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const tx = useSpring(tilt.x, { stiffness: 40, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => setTilt({ x: (e.clientX / window.innerWidth - 0.5) * 16, y: (e.clientY / window.innerHeight - 0.5) * 10 });
    const onOrient = (e: DeviceOrientationEvent) => setTilt({ x: Math.max(-12, Math.min(12, (e.gamma ?? 0) / 3)), y: 0 });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("deviceorientation", onOrient);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("deviceorientation", onOrient); };
  }, [reduce]);
  useEffect(() => { tx.set(tilt.x); }, [tilt.x, tx]);

  const d = partsInTz(wedding.mainDate, wedding.timezone);
  const base = 0.4;

  return (
    <section ref={ref} id="home" className="relative flex min-h-[min(92svh,900px)] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center sm:px-10 sm:pb-24 sm:pt-28">
      {wedding.features.video && (
        <>
          <video className="absolute inset-0 h-full w-full object-cover" src={wedding.media.video} poster={wedding.media.videoPoster || undefined} autoPlay muted loop playsInline />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-ivory/40 to-ivory" />
        </>
      )}
      {/* back layer */}
      <motion.img src={florals.garland} alt="" aria-hidden width={1536} height={768}
        style={{ y: back, x: useTransform(tx, (v) => v * 0.3) }}
        className="pointer-events-none absolute -top-6 left-1/2 w-[130%] max-w-[900px] -translate-x-1/2 opacity-40 blur-[1.5px]" />
      {/* mid layer */}
      <motion.img src={florals.corner} alt="" aria-hidden width={1024} height={1024}
        style={{ y: mid, x: useTransform(tx, (v) => v * -0.6) }}
        initial={{ opacity: 0, scale: 0.9 }} animate={start ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.6, ease: EASE }}
        className="pointer-events-none absolute -left-10 -top-10 w-48 sm:w-60 lg:w-80 drop-shadow-[0_8px_14px_rgba(80,60,40,0.15)]" />
      <motion.img src={florals.corner} alt="" aria-hidden width={1024} height={1024}
        style={{ y: mid, x: useTransform(tx, (v) => v * -0.6) }}
        initial={{ opacity: 0, scale: 0.9 }} animate={start ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.6, delay: 0.1, ease: EASE }}
        className="pointer-events-none absolute -right-10 -top-10 w-48 sm:w-60 lg:w-80 -scale-x-100 drop-shadow-[0_8px_14px_rgba(80,60,40,0.15)]" />
      {/* front layer */}
      <motion.img src={florals.garland} alt="" aria-hidden width={1536} height={768}
        style={{ y: front, x: useTransform(tx, (v) => v) }}
        initial={{ opacity: 0, y: 40 }} animate={start ? { opacity: 1 } : {}} transition={{ duration: 1.8, delay: 0.2, ease: EASE }}
        className="pointer-events-none absolute -bottom-10 left-1/2 w-[120%] max-w-[600px] -translate-x-1/2 drop-shadow-[0_10px_18px_rgba(80,60,40,0.18)]" />

      {start && (
        <div className="relative z-10 w-full max-w-2xl">
          <p lang="ar" dir="rtl" className="mb-5 font-display text-3xl text-gold-deep">{wedding.invocation}</p>
          <motion.p className="label-caps text-muted-foreground" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base, duration: 1, ease: EASE }}>
            {wedding.tagline}
          </motion.p>
          <h1 className="mt-6">
             <span className="sr-only">{wedding.groom.name} and {wedding.bride.name}</span>
            <span aria-hidden>
              <ScriptName text={wedding.groom.name} delay={base + 0.6} />
              <motion.span
                className="foil my-1 block font-display text-5xl italic"
                initial={{ opacity: 0, scale: 0.7, filter: "drop-shadow(0 0 0 transparent)" }}
                animate={{ opacity: 1, scale: 1, filter: "drop-shadow(0 0 14px rgba(230,203,138,0.8))" }}
                transition={{ delay: base + 2.2, duration: 1.2, ease: EASE }}
              >&amp;</motion.span>
              <ScriptName text={wedding.bride.name} delay={base + 2.8} />
            </span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base + 4.4, duration: 1, ease: EASE }}>
            <div className="mx-auto mt-8 flex items-center justify-center gap-2 sm:gap-4">
              <span className="gold-rule w-4 shrink-0 sm:w-8" />
              <p className="label-caps min-w-0 text-[0.62rem]">{d.weekday} · {d.day} {d.month} {d.year}</p>
              <span className="gold-rule w-4 shrink-0 sm:w-8" />
            </div>
            <p className="mt-3 font-display text-lg italic text-gold-deep">({wedding.secondaryDate})</p>
            <p className="mx-auto mt-5 max-w-lg font-display text-xl italic leading-relaxed">{wedding.invitation}</p>
          </motion.div>
          <motion.a href="#countdown" aria-label="Scroll to countdown" className="mx-auto mt-14 flex h-10 w-6 justify-center rounded-full border border-gold/60 pt-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: base + 5, duration: 1 }}>
            <span className="block h-2 w-0.5 rounded-full bg-gold" style={{ animation: "scrollcue 2s var(--ease-lux) infinite" }} />
          </motion.a>
        </div>
      )}
    </section>
  );
}
