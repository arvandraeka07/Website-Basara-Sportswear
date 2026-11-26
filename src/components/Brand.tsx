import { Palette, Ruler, Scissors } from "lucide-react";
import Reveal from "./Reveal";

const VALUES = [
  {
    icon: Palette,
    title: "Desain gratis",
    body: "Kami bantu mengubah ide dan identitas tim menjadi desain jersey siap cetak, tanpa biaya desain terpisah.",
  },
  {
    icon: Scissors,
    title: "Produksi rapi",
    body: "Setiap pesanan melewati kontrol kualitas yang sama — dari cetak hingga finishing.",
  },
  {
    icon: Ruler,
    title: "Mulai dari 10 pcs",
    body: "Cukup 10 pcs untuk mulai — pas untuk tim komunitas, sekolah, kantor, atau turnamen.",
  },
];

export default function Brand() {
  return (
    <section id="about" className="section section--compact border-b border-[var(--color-border)]">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="section-eyebrow">Tentang BASARA</p>
              <h2 className="section-title">Jersey bukan sekadar seragam.</h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={1}>
              <p className="text-[1.25rem] leading-[1.7] text-[var(--color-ink)] md:text-[1.4rem]">
                BASARA SPORTSWEAR membuat jersey bola & futsal custom untuk tim di Surakarta. Kami
                percaya jersey yang baik bukan hanya soal warna dan logo — tapi tentang bagaimana
                tim merasa saat memakainya.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 max-w-[65ch] text-[1rem] leading-[1.8] text-[var(--color-text-soft)]">
                Prosesnya sederhana: ceritakan kebutuhan tim lewat DM, kami bantu rancang desainnya,
                lalu produksi berjalan dengan minimal order 10 pcs. Fokus kami adalah jersey yang
                nyaman dipakai, rapi dijahit, dan benar-benar mewakili karakter tim.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-3 border-t border-[var(--color-border)] pt-6">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={(i + 1) as 1 | 2 | 3}>
                  <div className="border-l-2 border-[var(--color-brand)] pl-5">
                    <v.icon size={22} strokeWidth={1.7} className="text-[var(--color-brand-dark)]" aria-hidden="true" />
                    <h3 className="mt-4 font-[var(--font-heading)] text-[1.05rem] font-bold tracking-tight text-[var(--color-ink)]">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)]">
                      {v.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}