import { motion } from "framer-motion";
import { CalendarHeart, MapPin, Phone, CalendarPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { haptic } from "@/lib/wedding-utils";

type Key = "events" | "contact" | "save" | "location";

export function BottomDock({ visible, onSave, onLocation }: { visible: boolean; onSave: () => void; onLocation: () => void }) {
  const [active, setActive] = useState<Key>("events");
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id === "contact" ? "contact" : "events");
    }), { rootMargin: "-40% 0px -50% 0px" });
    ["events", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [visible]);

  const items: { key: Key; label: string; icon: typeof MapPin; action: () => void }[] = [
    { key: "events", label: wedding.dock.events, icon: CalendarHeart, action: () => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" }) },
    { key: "contact", label: wedding.dock.contact, icon: Phone, action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { key: "save", label: wedding.dock.save, icon: CalendarPlus, action: onSave },
    { key: "location", label: wedding.dock.location, icon: MapPin, action: onLocation },
  ];

  if (!visible) return null;
  return (
    <motion.nav aria-label="Quick actions" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-[max(0.9rem,env(safe-area-inset-bottom))] z-50 mx-auto w-[calc(100%-2rem)] max-w-[440px]">
      <ul className="glass flex justify-between rounded-full p-1.5 shadow-[var(--shadow-soft)]">
        {items.filter((it) => it.key !== "contact" || wedding.contacts.length > 0).map((it) => {
          const on = active === it.key;
          return (
            <li key={it.key} className="flex-1">
              <button type="button" onClick={() => { haptic(); setActive(it.key); it.action(); }} aria-current={on ? "true" : undefined}
                className="press relative flex w-full flex-col items-center gap-0.5 rounded-full py-2">
                {on && <motion.span layoutId="dock-ind" className="absolute inset-0 rounded-full border border-gold/60 bg-parchment" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                <it.icon className={`relative h-4 w-4 ${on ? "text-gold-deep" : "text-muted-foreground"}`} />
                <span className={`relative text-[0.58rem] uppercase tracking-[0.16em] ${on ? "text-ink" : "text-muted-foreground"}`}>{it.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
