import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE, partsInTz } from "@/lib/wedding-utils";
import { FoilText, Ornament } from "./FoilText";
import { Reveal } from "./Reveal";

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1.1em] w-[0.62em] overflow-hidden align-bottom">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={value} className="absolute inset-0 text-center"
          initial={{ y: "-100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}>{value}</motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Countdown() {
  const target = new Date(wedding.mainDate).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  const tz = wedding.timezone;
  const todayYmd = now ? partsInTz(new Date(now).toISOString(), tz).ymd : "";
  const eventYmd = partsInTz(wedding.mainDate, tz).ymd;
  const lastEnd = Math.max(...wedding.events.map((e) => new Date(e.end).getTime()));
  const state = !now ? "before" : todayYmd === eventYmd ? "dayOf" : now > lastEnd ? "after" : now > target ? "dayOf" : "before";

  const diff = Math.max(0, target - (now ?? target));
  const vals = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];

  return (
    <section id="countdown" className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="glass relative rounded-[2rem] px-3 py-10 text-center shadow-[var(--shadow-soft)] sm:px-8">
          <p className="label-caps text-muted-foreground">{wedding.countdown[state]}</p>
          <Ornament className="my-5" />
          {state === "before" ? (
            <div className="grid grid-cols-4 gap-1 sm:gap-4" role="timer" aria-live="off">
              {vals.map((v, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="font-display text-3xl leading-none text-ink min-[375px]:text-4xl sm:text-5xl">
                    {String(v).padStart(2, "0").split("").map((c, j) => <Digit key={j} value={c} />)}
                  </span>
                  <span className="label-caps mt-2 text-[0.58rem] text-gold-deep">{wedding.countdown.units[i]}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-script text-5xl"><FoilText>{state === "dayOf" ? "♥" : "Thank you"}</FoilText></p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
