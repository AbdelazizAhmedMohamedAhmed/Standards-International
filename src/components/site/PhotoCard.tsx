import type { ReactNode } from "react";
import type { TradePhoto } from "@/lib/trade-photos";
import { TradeImage } from "./TradeImage";

export function PhotoCard({
  photo,
  eyebrow,
  title,
  description,
  children,
}: {
  photo: TradePhoto;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden border border-border bg-card">
      <TradeImage photo={photo} className="aspect-[2/1] w-full object-cover" />
      <div className="flex flex-1 flex-col items-start border-t-2 border-gold px-5 py-5 sm:px-7">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-2xl font-medium leading-tight text-navy sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-[52ch] leading-relaxed text-foreground/85">{description}</p>
        <div className="mt-auto pt-5">{children}</div>
      </div>
    </article>
  );
}
