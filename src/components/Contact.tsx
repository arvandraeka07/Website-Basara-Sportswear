import { ArrowUpRight, Clock, Compass, MailWarning, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import Reveal from "./Reveal";
import { CONTACT } from "../lib/constants";

const INFO = [
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: `@${CONTACT.instagramHandle}`,
    detail: (
      <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-link">
        Buka profil →
      </a>
    ),
  },
  {
    icon: Clock,
    label: "Jam operasional",
    value: CONTACT.hours,
    detail: "Sesuai jam di bio akun resmi.",
  },
  {
    icon: MapPin,
    label: "Lokasi",
    value: CONTACT.city,
    detail: CONTACT.address || "Alamat lengkap bisa ditanyakan lewat DM.",
  },
  {
    icon: Compass,
    label: "Minimum order",
    value: CONTACT.minOrder,
    detail: "Berlaku untuk setiap pesanan custom.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-[var(--color-brand-paper)]">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-eyebrow">Kontak & order</p>
              <h2 className="section-title">Ceritakan tim Anda.</h2>
              <p className="section-subtitle">
                Konsultasikan desain, estimasi jumlah, dan pemesanan lewat Instagram DM. Kami
                membalas sesuai jam operasional.
              </p>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brand mt-2"
              >
                <InstagramIcon size={17} strokeWidth={2} aria-hidden="true" />
                DM Admin @basara_sportswear
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
              {CONTACT.whatsappUrl && (
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost ml-3 mt-2">
                  WhatsApp
                </a>
              )}
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={1}>
              <ul className="border-y border-[var(--color-border)]" role="list">
                {INFO.map((item) => (
                  <li key={item.label} className="flex gap-4 border-b border-[var(--color-border-soft)] py-5 last:border-b-0">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--color-brand-line)] text-[var(--color-brand-dark)]">
                      <item.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-[var(--font-heading)] text-[1.05rem] font-bold text-[var(--color-ink)]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[0.85rem] text-[var(--color-text-soft)]">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 border-l-2 border-[var(--color-brand)] pl-4">
                <MailWarning size={18} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                <p className="text-[0.82rem] leading-relaxed text-[var(--color-text-soft)]">
                  Belum ada nomor WhatsApp / email / alamat resmi yang terverifikasi di sini. Semua
                  informasi ditampilkan hanya bila tersedia — untuk sekarang, Instagram DM adalah
                  jalur resmi.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}