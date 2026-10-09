import { MessageCircle, Phone, Share2 } from "lucide-react";
import { useState } from "react";
import { wedding, personName } from "@/config/wedding";
import { florals } from "./FloralLayer";
import { Ornament, SectionHeading } from "./FoilText";
import { Reveal } from "./Reveal";
import { Monogram } from "./Splash";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const data = { title: wedding.site.title, text: wedding.site.description, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* cancelled */ }
  };

  return (
    <>
      {wedding.contacts.length > 0 && <section id="contact" className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading {...wedding.sections.contact} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {wedding.contacts.map((c, i) => (
            <Reveal key={c.phone} delay={i * 0.1}>
              <div className="rounded-3xl border border-gold/40 bg-ivory/80 p-5 text-center">
                <p className="label-caps text-[0.58rem] text-muted-foreground">{c.role}</p>
                <p className="mt-1 font-display text-2xl italic">{c.name}</p>
                <div className="mt-4 grid grid-cols-1 gap-2 min-[375px]:grid-cols-2">
                  <a href={`tel:${c.phone}`} className="btn-gold press"><Phone className="h-3.5 w-3.5" /> Call</a>
                  <a href={`https://wa.me/${c.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="btn-gold press"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>}

      <footer className="relative overflow-hidden px-6 pb-36 pt-10 text-center">
        <Reveal>
          <p className="invitation-body mx-auto max-w-xs">{wedding.closing.message}</p>
          <Ornament className="my-8" />
          <p className="label-caps text-muted-foreground">{wedding.closing.signoff}</p>
          <div className="name-container mx-auto mt-2 w-full max-w-2xl"><p className="couple-name">{personName(wedding.groom)}</p><span className="name-amp my-1">&amp;</span><p className="couple-name">{personName(wedding.bride)}</p></div>
          <div className="mt-8 flex justify-center"><Monogram size={84} /></div>
          <button type="button" onClick={share} className="btn-solid press mt-10"><Share2 className="h-3.5 w-3.5" /> {copied ? "Link copied" : wedding.closing.share}</button>
        </Reveal>
        <img src={florals.garland} alt="" aria-hidden loading="lazy" width={1536} height={768} className="pointer-events-none absolute -bottom-16 left-1/2 w-[120%] max-w-[900px] -translate-x-1/2 opacity-70" />
      </footer>
    </>
  );
}
