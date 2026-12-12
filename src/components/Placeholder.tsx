/**
 * Clearly identifiable placeholder for an archival asset that has not been
 * supplied yet. Deliberately hatched so it can never be mistaken for an
 * authentic archival photograph or video still.
 */
export function Placeholder({
  kind = "Archival photograph",
  tone = "dark",
  className = "",
  showMeta = true,
}: {
  kind?: string;
  tone?: "dark" | "light";
  className?: string;
  showMeta?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${kind}`}
      className={`relative overflow-hidden ${dark ? "placeholder-hatch text-gold/80" : "placeholder-hatch-light text-brown"} ${className}`}
    >
      {/* Corner registration marks, like an archival scan frame */}
      <span aria-hidden className={`absolute left-3 top-3 h-4 w-4 border-l border-t ${dark ? "border-gold/50" : "border-brown/50"}`} />
      <span aria-hidden className={`absolute right-3 top-3 h-4 w-4 border-r border-t ${dark ? "border-gold/50" : "border-brown/50"}`} />
      <span aria-hidden className={`absolute bottom-3 left-3 h-4 w-4 border-b border-l ${dark ? "border-gold/50" : "border-brown/50"}`} />
      <span aria-hidden className={`absolute bottom-3 right-3 h-4 w-4 border-b border-r ${dark ? "border-gold/50" : "border-brown/50"}`} />
      {showMeta && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span>Placeholder · {kind}</span>
          <span className="opacity-70">ID: pending</span>
        </div>
      )}
    </div>
  );
}
