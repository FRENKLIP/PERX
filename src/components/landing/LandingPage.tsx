import { useEffect, useState, type ReactNode } from "react";
import Marquee from "@/components/landing/Marquee";
import HowItWorks from "@/components/landing/HowItWorks";
import BentoGrid from "@/components/landing/BentoGrid";
import CountersStrip from "@/components/landing/CountersStrip";
import AudiencePanels from "@/components/landing/AudiencePanels";
import FAQ from "@/components/landing/FAQ";
import CursorRing from "@/components/landing/CursorRing";
import tiranaLandscape from "@/assets/tirana-dajti.jpg";

export default function LandingPage({ children }: { children?: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink font-body">
      <CursorRing />

      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-cream/85 backdrop-blur-md border-b border-border-soft" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className={`font-serif tracking-tight transition-all ${scrolled ? "text-xl" : "text-2xl"}`}>
            PERX<span className="text-accent-red">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
            <a href="#how" className="hover:text-ink transition-colors">How</a>
            <a href="#what" className="hover:text-ink transition-colors">Product</a>
            <a href="#who" className="hover:text-ink transition-colors">For you</a>
            <a href="#faq" className="hover:text-ink transition-colors">FAQ</a>
          </div>
          {children && (
            <a href="#enter" className="text-xs font-bold uppercase tracking-[0.2em] bg-ink text-cream px-4 py-2.5 rounded-full hover:bg-accent-red transition-colors">
              Sign in
            </a>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden fade-up">
        <img
          src={tiranaLandscape}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-[center_40%] opacity-25 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/45 via-cream/20 to-cream pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-24 text-center">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft mb-6">Issue 01 · Tirana, 2026</div>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[8.5rem] leading-[0.92] tracking-tight text-balance">
            Benefits that <em className="text-accent-red">feel</em> like a Friday in Blloku.
          </h1>
          <p className="text-ink-soft text-lg max-w-xl mx-auto mt-8 text-pretty">
            Tax-efficient gyms, meals, weekends and courses — picked by your team, paid straight to local providers.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {children && (
              <a href="#enter" className="bg-ink text-cream px-7 py-4 rounded-full font-bold text-sm hover:bg-accent-red transition-colors">
                Start free
              </a>
            )}
            <a href="#how" className="text-sm font-semibold hover:text-accent-red transition-colors story-link">
              See how it works
            </a>
          </div>
        </div>
      </section>

      <Marquee />

      <div id="how"><HowItWorks /></div>
      <div id="what"><BentoGrid /></div>

      {/* Editorial parallax spread */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
          alt="Boutique hotel interior at golden hour"
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
        <div className="relative max-w-5xl mx-auto px-6 h-full flex flex-col justify-end pb-20">
          <div className="text-cream/70 text-[10px] uppercase tracking-[0.24em] font-bold mb-4">Editor's note</div>
          <p className="font-serif text-4xl md:text-6xl text-cream leading-[1.05] max-w-3xl text-balance">
            "A salary tells you what a company can afford. A perk tells you who they <em className="text-accent-red">are</em>."
          </p>
        </div>
      </section>

      <CountersStrip />

      <div id="who"><AudiencePanels /></div>

      <div id="faq"><FAQ /></div>

      {children}

      <footer className="bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
          <div>
            <div className="font-serif text-4xl tracking-tight">PERX<span className="text-accent-red">.</span></div>
            <p className="text-cream/60 mt-4 max-w-sm text-sm">Tax-efficient benefits, paid straight to local providers. Made in Tirana for teams that care.</p>
          </div>
          <div className="grid grid-cols-3 gap-6 text-xs uppercase tracking-[0.18em] font-bold">
            <div>
              <div className="text-cream/40 mb-3">Product</div>
              <ul className="space-y-2 text-cream/80 normal-case tracking-normal font-medium">
                <li><a href="#how" className="hover:text-sage">How it works</a></li>
                <li><a href="#what" className="hover:text-sage">Features</a></li>
                <li><a href="#faq" className="hover:text-sage">FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="text-cream/40 mb-3">For</div>
              <ul className="space-y-2 text-cream/80 normal-case tracking-normal font-medium">
                <li><a href="#who" className="hover:text-sage">Employees</a></li>
                <li><a href="#who" className="hover:text-sage">Employers</a></li>
                <li><a href="#who" className="hover:text-sage">Providers</a></li>
              </ul>
            </div>
            <div>
              <div className="text-cream/40 mb-3">Company</div>
              <ul className="space-y-2 text-cream/80 normal-case tracking-normal font-medium">
                <li>Tirana, AL</li>
                <li>hello@perx.al</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between text-xs text-cream/50">
            <span>PERX · Made in Tirana</span>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
