import { wedding } from "@/config/wedding";
import { florals } from "./FloralLayer";
import { FoilText, SectionHeading } from "./FoilText";
import { Reveal } from "./Reveal";

function Card({ who, label, side }: { who: typeof wedding.bride; label: string; side: -1 | 1 }) {
  return (
    <Reveal x={side * 40} className="min-w-0">
      <article className="arch relative flex h-full flex-col items-center border border-gold/50 bg-ivory/70 p-2 text-center shadow-[var(--shadow-soft)]">
        <div className="arch relative flex w-full flex-1 flex-col items-center border border-gold/30 bg-parchment/60 px-3 pb-6 pt-6">
          <div className="arch mb-4 aspect-[3/4] w-full overflow-hidden bg-blush/40">
            {who.portrait ? (
              <img src={who.portrait} alt={who.fullName} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <img src={florals.sprig} alt="" aria-hidden loading="lazy" width={768} height={1024} className="h-full w-full object-contain p-3" />
            )}
          </div>
          <p className="label-caps text-[0.6rem] text-muted-foreground">{label}</p>
          <h3 className="mt-1 break-words font-script text-4xl leading-tight sm:text-5xl"><FoilText>{who.name}</FoilText></h3>
          <p className="mt-3 font-display text-sm italic text-muted-foreground">{who.parentsLabel}</p>
          <p className="mt-1 font-display text-[0.95rem] leading-snug">{who.parents}</p>
          <p className="mt-2 font-display text-sm leading-relaxed text-muted-foreground">{who.address}</p>
          {who.grandparents && <p className="mt-3 font-display text-sm italic leading-relaxed">{who.grandparents}</p>}
        </div>
      </article>
    </Reveal>
  );
}

export function FamilyCards() {
  return (
    <section id="families" className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 lg:py-20">
      <SectionHeading {...wedding.sections.families} />
      <div className="grid grid-cols-1 gap-6 min-[400px]:grid-cols-2 sm:gap-8">
        <Card who={wedding.groom} label={wedding.familyLabels.groom} side={-1} />
        <Card who={wedding.bride} label={wedding.familyLabels.bride} side={1} />
      </div>
    </section>
  );
}
