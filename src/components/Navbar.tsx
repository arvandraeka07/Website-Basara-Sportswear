import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";
import { CONTACT } from "../lib/constants";

const LINKS = [
  { id: "hero", label: "Home" },
  { id: "products", label: "Koleksi" },
  { id: "about", label: "Tentang" },
  { id: "gallery", label: "Galeri" },
  { id: "contact", label: "Kontak" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = useCallback((id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const onDark = !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${onDark ? "border-b border-transparent bg-[var(--color-ink)]/90" : "border-b border-[var(--color-border-soft)] bg-[var(--color-brand-paper)] shadow-sm"}`}
      >
        <nav className="container flex h-[68px] items-center justify-between gap-4" aria-label="Navigasi utama">
          <button
            type="button"
            onClick={() => go("hero")}
            className={`group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] transition-colors ${
              onDark
                ? "text-[var(--color-brand-paper)] hover:text-[var(--color-brand-paper)]"
                : "text-[var(--color-ink)] hover:text-[var(--color-ink)]"
            }`}
            aria-label="BASARA SPORTSWEAR - kembali ke atas"
          >
            <img src="/favicon.jpg" alt="Logo BASARA SPORTSWEAR" className="h-9 w-9 rounded-md object-cover" aria-hidden="true" />
            <span className="flex flex-col items-start leading-none">
              <span className="font-[var(--font-heading)] text-[1.05rem] font-extrabold tracking-[0.08em]">
                BASARA
              </span>
              <span
                className={`mt-[2px] text-[0.6rem] font-semibold tracking-[0.28em] ${onDark ? "text-[var(--color-brand-paper)]/60" : "text-[var(--color-text-soft)]"}`}
              >
                SPORTSWEAR
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 md:flex" role="list">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => go(l.id)}
                  className={`rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] ${
                    onDark
                      ? "text-[var(--color-brand-paper)]/80 hover:text-[var(--color-brand-paper)]"
                      : "text-[var(--color-text-soft)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--brand h-10 px-4 text-[0.85rem]"
            >
              Pesan via DM
            </a>
          </div>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] md:hidden ${
              onDark
                ? "border-[var(--color-brand-paper)]/20 text-[var(--color-brand-paper)] hover:bg-[var(--color-brand-paper)]/10"
                : "border-[var(--color-border-soft)] text-[var(--color-ink)] hover:bg-[var(--color-border-soft)]"
            }`}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
          </button>
        </nav>
      </header>

      <div
        id={menuId}
        className={`fixed inset-0 z-30 bg-[var(--color-brand-paper)] pt-[68px] transition-[opacity,transform] duration-300 md:hidden ${
          open ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="container flex h-full flex-col py-8">
          <p className="section-eyebrow mb-6">Navigasi</p>
          <ul className="flex flex-col" role="list">
            {LINKS.map((l, i) => (
              <li key={l.id} className="border-b border-[var(--color-border-soft)]">
                <button
                  type="button"
                  onClick={() => go(l.id)}
                  className="flex w-full items-center justify-between py-4 text-left font-[var(--font-heading)] text-[1.55rem] font-bold tracking-tight text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand-dark)] focus-visible:outline-none focus-visible:text-[var(--color-brand-dark)]"
                >
                  <span>{l.label}</span>
                  <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-[var(--color-muted)]">
                    0{i + 1}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-4 pb-8">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--brand w-full"
              onClick={() => setOpen(false)}
            >
              Pesan via Instagram DM
            </a>
            <p className="text-center text-[0.78rem] text-[var(--color-muted)]">
              Order DM Admin · {CONTACT.hours} · {CONTACT.city}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}