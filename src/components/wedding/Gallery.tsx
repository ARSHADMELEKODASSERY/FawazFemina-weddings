import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE } from "@/lib/wedding-utils";
import { SectionHeading } from "./FoilText";
import { Button } from "@/components/ui/button";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => o === null ? null : (o + 1) % wedding.gallery.length);
      if (e.key === "ArrowLeft") setOpen((o) => o === null ? null : (o - 1 + wedding.gallery.length) % wedding.gallery.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const selected = open === null ? undefined : wedding.gallery[open];

  return (
    <section id="gallery" className="mx-auto w-full max-w-5xl py-16 lg:py-20">
      <div className="px-5"><SectionHeading {...wedding.sections.gallery} /></div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-8">
        {wedding.gallery.map((g, i) => (
          <Button variant="outline" key={i} type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.alt}`}
            className="press h-auto w-[78%] min-w-0 shrink-0 snap-center overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] border border-gold/50 bg-ivory p-1.5 shadow-[var(--shadow-soft)] sm:w-full">
            <img src={g.src} alt={g.alt} loading="lazy" width={768} height={1024} className="arch aspect-[3/4] w-full object-cover" />
          </Button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer"
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/80 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.img key={open} src={selected.src} alt={selected.alt}
              className="arch max-h-[80dvh] w-auto max-w-full border border-gold/60 object-contain"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: EASE }} />
            <Button variant="outline" size="icon" type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="glass absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full text-ink">
              <X className="h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
