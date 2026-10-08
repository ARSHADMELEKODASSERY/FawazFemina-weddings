import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { wedding } from "@/config/wedding";
import { EASE, haptic } from "@/lib/wedding-utils";
import { FoilText, SectionHeading } from "./FoilText";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  guests: z.coerce.number().int().min(1).max(20),
  attending: z.enum(["yes", "no"], { required_error: "Please choose one" }),
  message: z.string().trim().max(1000).optional(),
  website: z.string().max(0).optional(), // honeypot
});
type Values = z.infer<typeof schema>;

function PetalBurst() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <motion.span key={i} className={i % 3 ? "absolute left-1/2 top-1/2 h-3 w-2 bg-blush" : "absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-gold"}
            style={{ borderRadius: i % 3 ? "80% 0 80% 0" : undefined }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: Math.cos(a) * 140, y: Math.sin(a) * 120, opacity: 0, rotate: 270 }}
            transition={{ duration: 1.6, ease: EASE }} />
        );
      })}
    </div>
  );
}

const field = "w-full border-0 border-b border-gold/50 bg-transparent px-0 py-3 font-display text-lg placeholder:text-muted-foreground/70 focus:border-gold-deep focus:outline-none focus:ring-0";

export function RSVPForm() {
  const c = wedding.rsvpCopy;
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 1, attending: "yes" },
  });
  const attending = watch("attending");

  const onSubmit = async (v: Values) => {
    setErr(null);
    if (v.website) { setDone(true); return; }
    const { error } = await supabase.from("rsvps").insert({ name: v.name, guests: v.guests, attending: v.attending === "yes", message: v.message || null });
    if (error) { setErr("Something went wrong. Please try again."); return; }
    haptic();
    setDone(true);
  };

  return (
    <section id="rsvp" className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 lg:py-20">
      <SectionHeading {...wedding.sections.rsvp} />
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-ivory/90 p-6 shadow-[var(--shadow-soft)]">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" className="relative py-14 text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: EASE }}>
                <PetalBurst />
                <p className="font-script text-5xl"><FoilText>Thank you</FoilText></p>
                <p className="mt-4 font-display text-lg italic">{c.success}</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate exit={{ opacity: 0 }}>
                <p className="text-center font-display text-sm italic text-muted-foreground">{wedding.sections.rsvp.deadline}</p>
                <label className="block">
                  <span className="label-caps text-[0.6rem] text-gold-deep">{c.name}</span>
                  <input {...register("name")} className={field} autoComplete="name" />
                  {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name.message}</span>}
                </label>
                <fieldset>
                  <legend className="label-caps mb-3 text-[0.6rem] text-gold-deep">{c.attending}</legend>
                  <div className="grid grid-cols-1 gap-2 min-[375px]:grid-cols-2">
                    {(["yes", "no"] as const).map((o) => (
                      <label key={o} className={`press cursor-pointer rounded-full border px-3 py-3 text-center font-display text-sm italic transition-colors ${attending === o ? "border-primary bg-primary text-primary-foreground" : "border-gold/50"}`}>
                        <input type="radio" value={o} {...register("attending")} className="sr-only" />
                        {o === "yes" ? c.yes : c.no}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {attending === "yes" && (
                  <label className="block">
                    <span className="label-caps text-[0.6rem] text-gold-deep">{c.guests}</span>
                    <input type="number" min={1} max={20} inputMode="numeric" {...register("guests")} className={field} />
                    {errors.guests && <span className="mt-1 block text-xs text-destructive">Please enter 1–20</span>}
                  </label>
                )}
                <label className="block">
                  <span className="label-caps text-[0.6rem] text-gold-deep">{c.message}</span>
                  <textarea rows={3} {...register("message")} className={`${field} resize-none`} />
                </label>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0" {...register("website")} />
                {err && <p className="text-center text-sm text-destructive" role="alert">{err}</p>}
                <button type="submit" disabled={isSubmitting} className="btn-solid press mt-2">{isSubmitting ? "Sending…" : c.submit}</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
