import type { TradePhoto } from "@/lib/trade-photos";

export function TradeImage({
  photo,
  sizes = "(min-width: 1280px) 560px, (min-width: 768px) 46vw, 100vw",
  priority = false,
  decorative = false,
  className,
}: {
  photo: TradePhoto;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <img
      {...photo}
      alt={decorative ? "" : photo.alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
