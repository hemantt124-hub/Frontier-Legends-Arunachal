import { creditUrl, type StockImage } from "@/content/media";

/** Attribution line for an illustrative stock photograph. */
export function Credit({ image, className = "", link = true }: { image: StockImage; className?: string; link?: boolean }) {
  return (
    <p className={`font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] ${className}`}>
      Stock photo · illustrative, not archival · {image.location} ·{" "}
      {link ? (
        <a href={creditUrl(image)} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-gold">
          {image.photographer} / Unsplash
        </a>
      ) : (
        <span>{image.photographer} / Unsplash</span>
      )}
    </p>
  );
}
