import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { GALLERY } from "../lib/constants";

export default function Gallery() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const close = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (!activeId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeId, close]);

  const active = GALLERY.find((g) => g.id === activeId) ?? null;

  return (
    <section id="gallery" className="section bg-[var(--color-brand-paper)]">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">Galeri</p>
            <h2 className="section-title">Produk, proses, dan cerita tim.</h2>
          </div>
          <p className="max-w-[44ch] text-[0.95rem] leading-relaxed text-[var(--color-text-soft)]">
            Dokumentasi dari Instagram resmi @basara_sportswear — koleksi, proses cetak, bahan kain,
            dan testimoni tim.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {GALLERY.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveId(g.id)}
              className="group relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-soft)] bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
              aria-label={`Buka galeri: ${g.caption}`}
            >
              {g.src.endsWith(".mp4")
                ? <video src={g.src} muted loop playsInline autoPlay className="aspect-[4/5] h-full w-full object-cover" aria-label={g.caption} />
                : <img src={g.src} alt={g.caption} loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />}
              <span className="absolute inset-x-0 bottom-0 bg-[var(--color-ink)]/70 px-4 pb-3 pt-8">
                <p className="font-[var(--font-heading)] text-[1rem] font-bold text-[var(--color-brand-paper)]">{g.caption}</p>
                <p className="mt-0.5 text-[0.74rem] uppercase tracking-[0.18em] text-[var(--color-brand-paper)]/80">{g.kind}</p>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-ink)]/85 px-3 pb-3 pt-[88px] sm:px-6 sm:pb-6 sm:pt-[96px]"
          onClick={close}
          role="presentation"
        >
          <div
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[640px] flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-brand-paper)] shadow-[var(--shadow-soft)] md:flex-row md:max-w-[880px] sm:max-h-[calc(100dvh-2rem)]"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-md bg-white text-[var(--color-ink)] border border-[var(--color-border)] transition-colors hover:bg-[var(--color-brand-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
              aria-label="Tutup galeri"
            >
              <X size={20} strokeWidth={2} />
            </button>
            <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden md:grid-cols-2 md:grid-rows-1">
              <div className="relative min-h-0 bg-[var(--color-brand-paper)]">
                {active.src.endsWith(".mp4")
                  ? <video src={active.src} controls playsInline className="h-full max-h-[34vh] w-full object-cover md:max-h-full" />
                  : <img src={active.src} alt={active.caption} className="h-full max-h-[34vh] w-full object-cover md:max-h-full" />}
              </div>
              <div className="flex min-h-0 flex-col gap-4 overflow-y-auto p-6 md:p-8">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-brand-dark)]">{active.kind}</p>
                <p className="text-[0.85rem] font-semibold text-[var(--color-ink)]">{active.caption}</p>
                <span className="text-[0.75rem] font-medium text-[var(--color-muted)]">
                  {String(GALLERY.indexOf(active) + 1).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}