import { ArrowUpRight } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import Reveal from "./Reveal";
import { CONTACT } from "../lib/constants";

export default function SocialCta() {
  return (
    <section className="relative overflow-hidden bg-(--color-ink) py-16 text-brand-paper md:py-24">
      <div className="container relative grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <Reveal>
            <p className="text-[0.78rem] font-semibold tracking-[0.16em] text-brand-soft">
              Instagram resmi
            </p>
            <h2 className="mt-4 font-(--font-heading) text-[clamp(2.25rem,6vw,4rem)] font-black leading-[1.02] tracking-[-0.03em]">
              Lihat prosesnya.
              <br />
              Ikuti ceritanya.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-[1.75] text-brand-paper/70">
              Foto terbaru, proses produksi, dan testimoni tim bisa Anda lihat langsung di akun
              Instagram resmi BASARA SPORTSWEAR.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-4">
          <Reveal delay={1}>
            <div className="relative rounded-md border border-brand-paper/12 bg-brand-paper/[0.04] p-6">
              <InstagramIcon size={30} strokeWidth={1.6} className="text-brand-soft" aria-hidden="true" />
              <p className="mt-5 font-(--font-heading) text-xl font-bold text-brand-paper">
                @{CONTACT.instagramHandle}
              </p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-brand-paper/65">
                Update koleksi, foto asli, testimoni, proses cetak, dan bahan kain — langsung dari
                akun resmi.
              </p>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brand mt-6 w-full"
              >
                Ikuti Instagram kami
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}