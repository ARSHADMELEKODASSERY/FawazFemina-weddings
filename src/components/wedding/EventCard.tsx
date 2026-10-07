import { motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { downloadIcs, haptic, partsInTz } from "@/lib/wedding-utils";
import { FloralCorner } from "./FloralLayer";
import { FoilText } from "./FoilText";

export function EventCard({ ev, onLocation }: { ev: WeddingEvent; onLocation: (ev: WeddingEvent) => void }) {
  const d = partsInTz(ev.start, wedding.timezone);
  const couple = `${wedding.bride.name} & ${wedding.groom.name}`;
  return (
    <motion.article whileHover={{ y: -4 }} whileTap={{ scale: 0.99 }}
      className="relative overflow-hidden rounded-3xl border border-gold/40 bg-ivory/90 p-6 shadow-[var(--shadow-soft)]">
      <FloralCorner pos="tr" size="w-24" className="opacity-80" />
      <FloralCorner pos="bl" size="w-20" className="opacity-60" />
      <h3 className="relative font-display text-3xl italic"><FoilText>{ev.title}</FoilText></h3>
      <div className="relative mt-5 flex items-center gap-5">
        <div className="flex w-24 shrink-0 flex-col items-center border-x border-gold/40 px-2 text-center">
          <span className="label-caps text-[0.58rem] text-gold-deep">{d.month}</span>
          <span className="font-display text-6xl leading-none">{d.day}</span>
          <span className="label-caps text-[0.55rem] text-muted-foreground">{d.weekday}</span>
          <span className="mt-1 font-display text-sm italic">{d.year}</span>
        </div>
        <div className="min-w-0 text-left">
          <p className="label-caps text-[0.62rem] text-gold-deep">{d.time}</p>
          <p className="mt-2 font-display text-xl leading-tight">{ev.venue}</p>
          <p className="mt-1 text-sm text-muted-foreground">{ev.address}</p>
          {ev.note && <p className="mt-2 font-display text-sm italic text-primary">{ev.note}</p>}
        </div>
      </div>
      <div className="relative mt-6 grid grid-cols-2 gap-2">
        <button type="button" className="btn-gold press" onClick={() => { haptic(); onLocation(ev); }}>
          <MapPin className="h-3.5 w-3.5" /> Location
        </button>
        <button type="button" className="btn-gold press" onClick={() => { haptic(); downloadIcs(ev, couple); }}>
          <CalendarPlus className="h-3.5 w-3.5" /> Calendar
        </button>
      </div>
    </motion.article>
  );
}
