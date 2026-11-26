import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-30 grid h-11 w-11 place-items-center rounded-[var(--radius-md)] border border-[var(--color-brand-paper)]/12 bg-[var(--color-ink)] text-[var(--color-brand-paper)] transition-[opacity,transform,background-color] duration-200 hover:bg-[var(--color-brand-dark)] hover:text-[var(--color-brand-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-soft)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-label="Kembali ke atas"
    >
      <ArrowUp size={20} strokeWidth={2} />
    </button>
  );
}