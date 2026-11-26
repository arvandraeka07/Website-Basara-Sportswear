import { Package, PenTool, ShieldCheck } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import Reveal from "./Reveal";
import { CONTACT } from "../lib/constants";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "Jersey berkualitas",
    body: "Standar produksi dijaga sejak proses cetak hingga finishing, dengan hasil yang konsisten.",
  },
  {
    icon: PenTool,
    title: "Desain gratis",
    body: "Konsultasi dan rancang desain jersey tidak dikenakan biaya terpisah.",
  },
  {
    icon: Package,
    title: "Minimal 10 pcs",
    body: "Cukup 10 pcs untuk mulai — pas untuk tim komunitas, sekolah, atau kantor.",
  },
  {
    icon: InstagramIcon,
    title: "Order via DM admin",
    body: `Konsultasi langsung lewat Instagram DM, jam operasional ${CONTACT.hours}.`,
  },
];

export default function WhyBasara() {
  return (
    <section className="section section--compact">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-eyebrow">Kenapa BASARA</p>
              <h2 className="section-title">Yang kami jaga di setiap pesanan.</h2>
              <p className="section-subtitle">
                Empat hal yang jadi dasar kami bekerja: kualitas jersey, desain, jumlah pesanan,
                dan komunikasi.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex h-full gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--color-brand-line)] text-[var(--color-brand-dark)]">
                    <item.icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[1.05rem] font-bold tracking-tight text-[var(--color-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-[1.65] text-[var(--color-text-soft)]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}