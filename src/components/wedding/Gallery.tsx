import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE } from "@/lib/wedding-utils";
import { SectionHeading } from "./FoilText";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o! + 1) % wedding.gallery.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o! - 1 + wedding.gallery.length) % wedding.gallery.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id="gallery" className="py-16">
      <div className="px-5"><SectionHeading {...wedding.sections.gallery} /></div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-4 [scrollbar-width:none]">
        {wedding.gallery.map((g, i) => (
          <button key={i} type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.alt}`}
            className="arch press w-[68%] shrink-0 snap-center overflow-hidden border border-gold/50 bg-ivory p-1.5 shadow-[var(--shadow-soft)]">
            <img src={g.src} alt={g.alt} loading="lazy" width={768} height={1024} className="arch aspect-[3/4] w-full object-cover" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer"
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/80 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.img key={open} src={wedding.gallery[open]!.src} alt={wedding.gallery[open]!.alt}
              className="arch max-h-[80vh] w-auto max-w-full border border-gold/60 object-cover"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: EASE }} />
            <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="glass absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full text-ink">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
