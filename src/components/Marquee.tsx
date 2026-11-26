const ITEMS = [
  "CUSTOM JERSEY BOLA",
  "CUSTOM JERSEY FUTSAL",
  "DESAIN GRATIS",
  "MINIMAL ORDER 10 PCS",
  "SURAKARTA",
  "JERSEY BERKUALITAS",
  "ORDER VIA DM",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-brand-line)] py-3 text-[var(--color-ink)]" aria-hidden="true">
      <div className="marquee__track flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8 text-[0.78rem] font-bold uppercase tracking-[0.18em]">
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ink)]/35" />
          </span>
        ))}
      </div>
    </div>
  );
}
