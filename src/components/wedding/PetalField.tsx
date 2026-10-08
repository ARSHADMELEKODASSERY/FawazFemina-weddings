import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type P = { left: number; delay: number; dur: number; size: number; dx: number; r: number; gold: boolean; o: number };

export function PetalField({ count = 16 }: { count?: number }) {
  const reduce = useReducedMotion();
  const [petals, setPetals] = useState<P[]>([]);
  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * -20,
        dur: 14 + Math.random() * 12,
        size: 8 + Math.random() * 10,
        dx: -60 + Math.random() * 120,
        r: 180 + Math.random() * 360,
        gold: i % 3 === 0,
        o: 0.5 + Math.random() * 0.4,
      })),
    );
  }, [count]);
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 mx-auto max-w-[1200px] overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className={p.gold ? "absolute rounded-full bg-gold-light" : "absolute bg-blush"}
          style={{
            left: `${p.left}%`,
            top: 0,
            width: p.gold ? p.size / 3 : p.size,
            height: p.gold ? p.size / 3 : p.size * 0.7,
            borderRadius: p.gold ? "999px" : "80% 0 80% 0",
            animation: `drift ${p.dur}s linear ${p.delay}s infinite`,
            willChange: "transform",
            ["--dx" as string]: `${p.dx}px`,
            ["--r" as string]: `${p.r}deg`,
            ["--o" as string]: p.o,
            boxShadow: p.gold ? "0 0 6px var(--gold-light)" : undefined,
          }}
        />
      ))}
    </div>
  );
}
