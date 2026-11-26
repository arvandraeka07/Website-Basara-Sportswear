import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Brand from "./components/Brand";
import Products from "./components/Products";
import WhyBasara from "./components/WhyBasara";
import Gallery from "./components/Gallery";
import SocialCta from "./components/SocialCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  const [boot, setBoot] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBoot(false), 700);
    return () => clearTimeout(t);
  }, []);

  const explore = () => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div
        className={`loading ${boot ? "" : "loading--hidden"} fixed inset-0 z-[60] flex flex-col items-center justify-center`}
        style={{ transitionDelay: "0ms" }}
      >
        <div className="loader-ring" />
        <span className="mt-4 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[var(--color-brand-dark)]">
          BASARA SPORTSWEAR
        </span>
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero onExplore={explore} />
        <Marquee />
        <Brand />
        <Products />
        <WhyBasara />
        <Gallery />
        <SocialCta />
        <Contact />
        <Footer />
      </main>

      <BackToTop />
    </>
  );
}
