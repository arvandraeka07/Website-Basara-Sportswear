import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { CONTACT } from "../lib/constants";

interface HeroProps {
  onExplore: () => void;
}

const FACTS = [
  { k: "Fokus", v: "Jersey bola & futsal custom" },
  { k: "Kota", v: CONTACT.city },
  { k: "Termasuk", v: "Desain gratis + konsultasi" },
  { k: "Pemesanan", v: `Min. ${CONTACT.minOrder} via DM` },
] as const;

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section id="hero" className="bg-[var(--color-ink)] text-[var(--color-brand-paper)]">
      <div className="container grid gap-12 pb-16 pt-28 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-36">
        <div className="lg:col-span-7">
          <p className="text-[0.78rem] font-semibold tracking-[0.16em] text-[var(--color-brand-soft)] reveal is-visible">
            Jersey bola & futsal custom · Surakarta
          </p>

          <h1 className="mt-5 font-[var(--font-heading)] text-[clamp(3rem,10vw,6.25rem)] font-black leading-[0.9] tracking-[-0.04em] reveal reveal-delay-1 is-visible">
            <span className="block">Jersey yang</span>
            <span className="block">mewakili</span>
            <span className="block text-[var(--color-brand-soft)]">tim Anda.</span>
          </h1>

          <p className="mt-8 max-w-[36rem] text-[1.05rem] leading-[1.8] text-[var(--color-brand-paper)]/72 reveal reveal-delay-2 is-visible">
            BASARA SPORTSWEAR membuat jersey bola dan futsal custom di Surakarta. Desain gratis,
            komunikasi langsung dengan admin, minimal order 10 pcs.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 reveal reveal-delay-2 is-visible">
            <button type="button" className="btn btn--brand" onClick={onExplore}>
              Lihat koleksi
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
            <a
              href="#contact"
              className="btn btn--light"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Konsultasi via DM
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <ul
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.84rem] text-[var(--color-brand-paper)]/62 reveal reveal-delay-3 is-visible"
            role="list"
          >
            <li className="flex items-center gap-2">
              <Clock size={15} strokeWidth={1.8} className="text-[var(--color-brand-soft)]" aria-hidden="true" />
              {CONTACT.hours}
            </li>
            <li className="hidden h-1 w-1 rounded-full bg-[var(--color-brand-paper)]/30 sm:block" aria-hidden="true" />
            <li>Minimal order {CONTACT.minOrder}</li>
            <li className="hidden h-1 w-1 rounded-full bg-[var(--color-brand-paper)]/30 sm:block" aria-hidden="true" />
            <li>Desain gratis</li>
          </ul>
        </div>

        <div className="lg:col-span-5 reveal reveal-delay-2 is-visible">
          <div className="relative border border-[var(--color-brand-paper)]/12 bg-[var(--color-brand-paper)]/[0.04] p-3 sm:p-4">
            <div className="image-wrap image-ratio--portrait">
              <img
                src="/assets/hero-utama.jpg"
                alt="KOLEKSI 01 — foto utama segera hadir"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[var(--color-brand-paper)]/10 pt-3 text-[0.74rem] tracking-[0.08em] text-[var(--color-brand-paper)]/55">
              <span>Min. 10 pcs</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-brand-paper)]/10">
        <div className="container grid grid-cols-2 md:grid-cols-4">
          {FACTS.map((f, i) => (
            <div
              key={f.k}
              className={`px-0 py-6 md:px-6 md:first:pl-0 ${i % 2 === 1 ? "pl-4" : ""} ${
                i < FACTS.length - 2 ? "border-b border-[var(--color-brand-paper)]/10 md:border-b-0" : ""
              } ${i < FACTS.length - 1 ? "md:border-r md:border-[var(--color-brand-paper)]/10" : ""}`}
            >
              <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-[var(--color-brand-soft)]">
                {f.k}
              </p>
              <p className="mt-2 text-[0.92rem] leading-snug text-[var(--color-brand-paper)]/80">{f.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
