import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { wedding } from "@/config/wedding";

export type MusicHandle = { start: () => void };
const KEY = "wedding-music-muted";

export const MusicToggle = forwardRef<MusicHandle, { visible: boolean }>(function MusicToggle({ visible }, ref) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const wantPlay = useRef(false);

  const fadeTo = (target: number, ms = 1500) => {
    const a = audio.current; if (!a) return;
    const startV = a.volume, t0 = performance.now();
    const step = (t: number) => { const p = Math.max(0, Math.min(1, (t - t0) / ms)); a.volume = startV + (target - startV) * p; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const play = () => {
    const a = audio.current; if (!a) return;
    a.volume = 0;
    a.play().then(() => { setPlaying(true); fadeTo(0.6); }).catch(() => setAvailable(false));
  };

  useImperativeHandle(ref, () => ({
    start: () => { if (localStorage.getItem(KEY) === "1") return; wantPlay.current = true; play(); },
  }));

  useEffect(() => {
    const onVis = () => {
      const a = audio.current; if (!a) return;
      if (document.hidden) a.pause();
      else if (wantPlay.current) a.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (playing) { a.pause(); setPlaying(false); wantPlay.current = false; localStorage.setItem(KEY, "1"); }
    else { localStorage.removeItem(KEY); wantPlay.current = true; play(); }
  };

  if (!wedding.features.music) return null;
  return (
    <>
      <audio ref={audio} src={wedding.media.music} loop preload="none" onError={() => setAvailable(false)} />
      {visible && available && (
        <button type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? "Pause background music" : "Play background music"}
          className="glass press fixed right-[max(1rem,calc((100vw-1200px)/2+1rem))] top-[max(1rem,env(safe-area-inset-top))] z-50 flex h-11 w-11 items-center justify-center gap-[3px] rounded-full">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block w-[2px] rounded-full bg-gold-deep"
              style={{ height: 14, transformOrigin: "bottom", transform: playing ? undefined : "scaleY(0.3)", animation: playing ? `eq ${0.8 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` : "none" }} />
          ))}
        </button>
      )}
    </>
  );
});
