export function SectionLabel({ index, label, tone = "dark" }: { index: string; label: string; tone?: "dark" | "light" }) {
  return (
    <p className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.28em] ${tone === "dark" ? "text-gold" : "text-brown"}`}>
      <span>{index}</span>
      <span aria-hidden className={`h-px w-10 ${tone === "dark" ? "bg-gold/60" : "bg-brown/50"}`} />
      <span>{label}</span>
    </p>
  );
}
