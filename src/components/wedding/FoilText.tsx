import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FoilText({ as: Tag = "span", className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return <Tag className={cn("foil", className)}>{children}</Tag>;
}

export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden>
      <span className="gold-rule w-16" />
      <svg width="18" height="18" viewBox="0 0 24 24" className="text-gold">
        <path d="M12 2 C13 8 16 11 22 12 C16 13 13 16 12 22 C11 16 8 13 2 12 C8 11 11 8 12 2Z" fill="currentColor" />
      </svg>
      <span className="gold-rule w-16" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="label-caps text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-3 break-words font-display text-4xl italic leading-tight sm:text-5xl">
        <FoilText>{title}</FoilText>
      </h2>
      <Ornament className="mt-4" />
    </div>
  );
}
