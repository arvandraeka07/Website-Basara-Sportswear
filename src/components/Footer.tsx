import InstagramIcon from "./InstagramIcon";
import { CONTACT } from "../lib/constants";

const NAV = [
  { id: "hero", label: "Home" },
  { id: "products", label: "Koleksi" },
  { id: "about", label: "Tentang" },
  { id: "gallery", label: "Galeri" },
  { id: "contact", label: "Kontak" },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[var(--color-ink)] pt-14 text-[var(--color-brand-paper)]">
      <div className="container grid gap-10 border-b border-[var(--color-brand-paper)]/10 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <button
            type="button"
            onClick={() => go("hero")}
            className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
            aria-label="Kembali ke atas"
          >
            <img src="/favicon.jpg" alt="Logo BASARA SPORTSWEAR" className="h-10 w-10 rounded-md object-cover" />
            <span className="flex flex-col items-start leading-none">
              <span className="font-[var(--font-heading)] text-[1.05rem] font-extrabold tracking-[0.08em]">
                BASARA
              </span>
              <span className="mt-[3px] text-[0.62rem] font-semibold tracking-[0.28em] text-[var(--color-brand-paper)]/60">
                SPORTSWEAR
              </span>
            </span>
          </button>
          <p className="mt-5 max-w-[36ch] text-[0.9rem] leading-[1.75] text-[var(--color-brand-paper)]/68">
            Jersey bola & futsal custom dari Surakarta. Desain gratis, minimal order 10 pcs, order
            lewat DM Instagram.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-[0.72rem] font-bold tracking-[0.14em] text-[var(--color-brand-soft)]">
            Navigasi
          </p>
          <ul className="mt-4 space-y-2.5" role="list">
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => go(n.id)}
                  className="text-[0.9rem] text-[var(--color-brand-paper)]/72 transition-colors hover:text-[var(--color-brand-paper)] focus-visible:outline-none focus-visible:text-[var(--color-brand-paper)]"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[0.72rem] font-bold tracking-[0.14em] text-[var(--color-brand-soft)]">
            Kontak
          </p>
          <ul className="mt-4 space-y-3 text-[0.9rem] text-[var(--color-brand-paper)]/72" role="list">
            <li>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-brand-paper)]"
              >
                <InstagramIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                @{CONTACT.instagramHandle}
              </a>
            </li>
            <li>{CONTACT.city} · {CONTACT.hours}</li>
            <li>Minimal order {CONTACT.minOrder}</li>
            {CONTACT.address && <li>{CONTACT.address}</li>}
          </ul>
        </div>
      </div>

      <div className="container flex flex-col gap-3 py-6 text-[0.78rem] text-[var(--color-brand-paper)]/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {YEAR} BASARA SPORTSWEAR. Semua hak dilindungi.</p>
        <p>Informasi publik diverifikasi dari Instagram resmi.</p>
      </div>
    </footer>
  );
}