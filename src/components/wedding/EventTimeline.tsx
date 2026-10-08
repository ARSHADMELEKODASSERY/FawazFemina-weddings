import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { EventCard } from "./EventCard";
import { SectionHeading } from "./FoilText";
import { Reveal } from "./Reveal";

export function EventTimeline({ onLocation }: { onLocation: (ev: WeddingEvent) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const len = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <section id="events" className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-8 lg:py-20">
      <SectionHeading {...wedding.sections.events} />
      <div ref={ref} className="relative pl-8">
        <svg className="absolute left-2 top-0 h-full w-4" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="vine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E6CB8A" /><stop offset=".5" stopColor="#C6A15B" /><stop offset="1" stopColor="#9C7A34" />
            </linearGradient>
          </defs>
          <motion.path d="M8 0 C 2 12, 14 22, 8 34 S 2 56, 8 68 S 14 88, 8 100" fill="none" stroke="url(#vine)" strokeWidth="0.8"
            vectorEffect="non-scaling-stroke" style={{ pathLength: len }} />
        </svg>
        <div className={`grid grid-cols-1 gap-8 ${wedding.events.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
          {wedding.events.map((ev, i) => (
            <Reveal key={ev.id} delay={i * 0.1} className="relative">
              <span className="absolute -left-[1.85rem] top-8 h-3 w-3 rotate-45 border border-gold bg-ivory" aria-hidden />
              <EventCard ev={ev} onLocation={onLocation} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
