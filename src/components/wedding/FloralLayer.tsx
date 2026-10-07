import corner from "@/assets/floral-corner.png";
import garland from "@/assets/floral-garland.png";
import sprig from "@/assets/floral-sprig.png";
import { cn } from "@/lib/utils";

export const florals = { corner, garland, sprig };

type Pos = "tl" | "tr" | "bl" | "br";
const posCls: Record<Pos, string> = {
  tl: "left-0 top-0",
  tr: "right-0 top-0 -scale-x-100",
  bl: "left-0 bottom-0 -scale-y-100",
  br: "right-0 bottom-0 -scale-100",
};

export function FloralCorner({ pos, className, size = "w-40" }: { pos: Pos; className?: string; size?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", posCls[pos], size, className)}>
      <img src={corner} alt="" width={1024} height={1024} loading="lazy" className={cn("h-auto w-full drop-shadow-[0_6px_10px_rgba(80,60,40,0.12)]", pos === "tl" || pos === "bl" ? "sway" : "sway")} />
    </div>
  );
}
