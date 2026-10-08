import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, CalendarPlus } from "lucide-react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { downloadIcs, partsInTz } from "@/lib/wedding-utils";
import { BottomDock } from "./BottomDock";
import { BottomSheet } from "./BottomSheet";
import { ContactFooter } from "./ContactFooter";
import { Countdown } from "./Countdown";
import { EventTimeline } from "./EventTimeline";
import { FamilyCards } from "./FamilyCards";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { MusicToggle, type MusicHandle } from "./MusicToggle";
import { PetalField } from "./PetalField";
import { RSVPForm } from "./RSVPForm";
import { Splash } from "./Splash";

type Sheet = { kind: "location"; ev?: WeddingEvent } | { kind: "save" } | null;

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [sheet, setSheet] = useState<Sheet>(null);
  const music = useRef<MusicHandle>(null);
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`;

  useEffect(() => { document.body.style.overflow = opened ? "" : "hidden"; }, [opened]);
  const close = useCallback(() => setSheet(null), []);

  const onOpen = () => { music.current?.start(); setTimeout(() => setOpened(true), 1000); };
  const sheetEvents = sheet?.kind === "location" && sheet.ev ? [sheet.ev] : wedding.events;

  return (
    <div className="grain relative mx-auto min-h-screen w-full max-w-[1200px] overflow-x-clip bg-ivory shadow-[var(--shadow-column)]">
      <Splash onOpen={onOpen} />
      <MusicToggle ref={music} visible={opened} />
      {opened && <PetalField count={16} />}
      <main>
        <Hero start={opened} />
        {opened && (
          <>
            <Countdown />
            <FamilyCards />
            <EventTimeline onLocation={(ev) => setSheet({ kind: "location", ev })} />
            {wedding.features.gallery && <Gallery />}
            {wedding.features.rsvp && <RSVPForm />}
            <ContactFooter />
          </>
        )}
      </main>
      <BottomDock visible={opened} onSave={() => setSheet({ kind: "save" })} onLocation={() => setSheet({ kind: "location" })} />

      <BottomSheet open={!!sheet} onClose={close} title={sheet?.kind === "save" ? "Save the dates" : "Venues"}>
        <ul className="flex flex-col divide-y divide-gold/30">
          {sheetEvents.map((ev) => {
            const d = partsInTz(ev.start, wedding.timezone);
            return (
              <li key={ev.id} className="flex items-center gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl italic">{ev.title}</p>
                  <p className="text-sm text-muted-foreground">{d.day} {d.month} · {d.time}</p>
                  {sheet?.kind === "location" && <p className="mt-1 text-sm">{ev.venue}, {ev.address}</p>}
                </div>
                {sheet?.kind === "save" ? (
                  <button type="button" onClick={() => downloadIcs(ev, couple)} className="btn-gold press shrink-0" aria-label={`Add ${ev.title} to calendar`}><CalendarPlus className="h-3.5 w-3.5" /></button>
                ) : (
                  <a href={ev.mapsUrl} target="_blank" rel="noreferrer" className="btn-gold press shrink-0">Map <ExternalLink className="h-3 w-3" /></a>
                )}
              </li>
            );
          })}
        </ul>
      </BottomSheet>
    </div>
  );
}
