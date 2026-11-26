import { useState } from "react";
import Reveal from "./Reveal";
import ProductModal from "./ProductModal";
import { CATEGORY_LABELS, CONTACT, PRODUCTS, type Product } from "../lib/constants";

export default function Products() {
  const [active, setActive] = useState<Product | null>(null);

  return (
    <section id="products" className="section bg-[var(--color-brand-paper)]">
      <div className="container">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-eyebrow">Koleksi</p>
              <h2 className="section-title">Temukan jersey tim Anda.</h2>
              <p className="section-subtitle mb-0">
                Foto dan detail produk resmi sedang dilengkapi. Untuk koleksi terbaru, hubungi
                admin lewat DM Instagram.
              </p>
            </div>
          </div>
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {PRODUCTS.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-soft)] bg-white transition-colors duration-200 hover:border-[var(--color-brand)]/30"
                  aria-label={`Lihat detail ${p.name}`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    className="relative block aspect-[4/5] overflow-hidden bg-[var(--color-brand-paper)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand)]"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)]">
                      {CATEGORY_LABELS[p.category]}
                    </span>
                    {p.placeholderNote && (
                      <span className="absolute bottom-3 left-3 right-3 rounded-md bg-[var(--color-ink)]/80 px-3 py-2 text-[0.72rem] font-medium leading-snug text-[var(--color-brand-paper)]">
                        {p.placeholderNote}
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-[var(--font-heading)] text-[1.15rem] font-bold tracking-tight text-[var(--color-ink)]">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[0.86rem] text-[var(--color-text-soft)]">
                      {p.price ?? "Harga: tanya admin"}
                    </p>

                    <div className="mt-auto flex items-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setActive(p)}
                        className="btn btn--ghost h-10 flex-1 px-4 text-[0.82rem]"
                      >
                        Lihat detail
                      </button>
                      <a
                        href={CONTACT.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--brand h-10 flex-1 px-4 text-[0.82rem]"
                      >
                        Tanya DM
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-5 py-4 text-[0.84rem] leading-relaxed text-[var(--color-text-soft)]">
            <strong className="font-semibold text-[var(--color-ink)]">Catatan katalog:</strong>{" "}
            item di atas masih berupa slot contoh. Foto, harga, dan ukuran akan diganti setelah
            data resmi tersedia — kami tidak menambahkan produk fiktif.
          </p>
        </Reveal>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}
