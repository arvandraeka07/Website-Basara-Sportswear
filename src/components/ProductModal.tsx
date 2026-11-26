import { useEffect } from "react";
import { createPortal } from "react-dom";
import { CalendarClock, ChevronDown, Tag, X } from "lucide-react";
import { CATEGORY_LABELS, CONTACT, type Product } from "../lib/constants";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const images = product.images.length > 0 ? product.images : ["/assets/placeholder-jersey-bola.jpg"];
  const src = images[0];
  const Active = src.endsWith(".mp4")
    ? <video src={src} controls playsInline className="h-full max-h-[34vh] w-full object-cover md:max-h-full" />
    : <img src={src} alt={product.name} className="h-full max-h-[34vh] w-full object-cover md:max-h-full" />;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-ink)]/85 px-3 pb-3 pt-[88px] sm:px-6 sm:pb-6 sm:pt-[96px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative flex max-h-full w-full max-w-[640px] flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-brand-paper)] shadow-[var(--shadow-soft)] md:flex-row md:max-w-[880px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-md bg-[var(--color-brand-paper)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand-line)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
          aria-label="Tutup detail produk"
        >
          <X size={20} strokeWidth={2} />
        </button>

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden md:grid-cols-2 md:grid-rows-1">
          <div className="relative min-h-0 bg-[var(--color-brand-paper)]">
            {Active}
            {product.placeholderNote && (
              <span className="absolute bottom-3 left-3 right-3 rounded-md bg-[var(--color-ink)]/85 px-3 py-2 text-[0.72rem] font-medium leading-snug text-[var(--color-brand-paper)]">
                {product.placeholderNote}
              </span>
            )}
          </div>

          <div className="flex min-h-0 flex-col gap-4 overflow-y-auto p-6 md:p-8">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-brand-dark)]">
              {CATEGORY_LABELS[product.category]}
            </p>
            <h3 id="product-modal-title" className="font-[var(--font-heading)] text-[1.8rem] font-black leading-tight tracking-tight text-[var(--color-ink)]">
              {product.name}
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              {product.price ? (
                <span className="rounded-[var(--radius-sm)] bg-[var(--color-brand-dark)] px-3 py-2 text-[0.95rem] font-bold text-white">
                  {product.price}
                </span>
              ) : (
                <span className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white px-3 py-2 text-[0.9rem] font-semibold text-[var(--color-text-soft)]">
                  Harga: tanya admin
                </span>
              )}
              {product.placeholderNote && (
                <span className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-dashed border-[var(--color-border)] px-3 py-2 text-[0.78rem] text-[var(--color-muted)]">
                  <Tag size={13} strokeWidth={2} aria-hidden="true" />
                  Detail segera hadir
                </span>
              )}
            </div>

            <ul className="grid gap-2 text-sm text-[var(--color-text-soft)] sm:grid-cols-2">
              <li className="flex items-start gap-2 rounded-[var(--radius-sm)] bg-white px-3 py-2.5">
                <CalendarClock size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--color-brand-dark)]" aria-hidden="true" />
                <span>
                  Pesan lewat DM admin · {CONTACT.hours}
                  <br />
                  <span className="text-[0.8rem] text-[var(--color-muted)]">Minimal order {CONTACT.minOrder}</span>
                </span>
              </li>
              <li className="flex items-start gap-2 rounded-[var(--radius-sm)] bg-white px-3 py-2.5">
                <ChevronDown size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--color-brand-dark)]" aria-hidden="true" />
                <span>
                  {product.sizes.length > 0
                    ? `Ukuran tersedia: ${product.sizes.join(" · ")}`
                    : "Ukuran dikonfirmasi via DM"}
                </span>
              </li>
            </ul>

            <div>
              <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Detail produk
              </h4>
              <p className="mt-2 text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)]">
                {product.description ?? "Detail produk akan ditambahkan setelah foto dan informasi resmi tersedia."}
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-2">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brand"
              >
                Pesan via Instagram DM
              </a>
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Kembali ke koleksi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}