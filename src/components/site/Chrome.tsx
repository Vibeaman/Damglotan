import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { WaIcon } from "./WaIcon";
import { Button } from "@/components/ui/button";
import { CONTACT, wa } from "@/lib/site";
import { LeadForm } from "./LeadForm";

const NAV = [
  { to: "/properties", label: "Properties" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? Math.min(1, window.scrollY / available) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="absolute inset-x-0 top-16 h-0.5 overflow-hidden md:top-20" aria-hidden="true"><div ref={ref} className="h-full origin-left scale-x-0 bg-primary" /></div>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="Damglotan Properties home"><Logo className="h-9 md:h-11" /></Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="relative text-[0.95rem] font-medium text-foreground/80 transition-colors after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100" activeProps={{ className: "text-primary after:scale-x-100" }}>{n.label}</Link>
          ))}
          <Button asChild variant="hero" size="lg"><a href={wa("Hello Damglotan, I'd like to book an inspection.")} target="_blank" rel="noopener">Book Inspection</a></Button>
        </nav>
        <button className="grid size-11 place-items-center md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <ScrollProgress />
      {open && (
        <nav className="mobile-menu-enter border-t border-border bg-background md:hidden" aria-label="Mobile">
          <div className="container-x grid py-3">
            <Link to="/" onClick={() => setOpen(false)} className="py-3 text-lg font-medium">Home</Link>
            {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-lg font-medium">{n.label}</Link>)}
          </div>
        </nav>
      )}
    </header>
  );
}

export function StickyActions() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background p-2 md:hidden">
        <a href={CONTACT.tel} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-primary font-semibold text-primary"><Phone className="size-5" /> Call Now</a>
        <a href={wa()} target="_blank" rel="noopener" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground"><WaIcon /> WhatsApp</a>
      </div>
      <a href={wa()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="lift fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift md:grid"><WaIcon className="size-7" /></a>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-fingerprint bg-navy pb-24 pt-16 text-navy-foreground md:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo light className="h-12" />
          <p className="mt-4 font-display text-2xl italic">Invest Today… Build Tomorrow.</p>
          <p className="mt-2 text-sm opacity-70">Damglotan Properties · CAC {CONTACT.rcNumber} · Real estate since 2023</p>
        </div>
        <div className="grid content-start gap-2 text-[0.95rem]">
          <p className="eyebrow opacity-60">Talk to us</p>
          <a href={CONTACT.tel} className="py-1 hover:underline">{CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONTACT.email}`} className="py-1 hover:underline">{CONTACT.email}</a>
          <p className="opacity-70">{CONTACT.address}</p>
          <div className="mt-2 flex gap-4">
            <a href={CONTACT.instagram} target="_blank" rel="noopener" className="py-1 hover:underline">Instagram</a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener" className="py-1 hover:underline">Facebook</a>
            <a href={CONTACT.tiktok} target="_blank" rel="noopener" className="py-1 hover:underline">TikTok</a>
          </div>
        </div>
        <div>
          <p className="eyebrow opacity-60">Get the price list on WhatsApp</p>
          <div className="mt-3"><LeadForm variant="pricelist" source="footer" dark /></div>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-wrap gap-6 border-t border-navy-foreground/15 pt-6 text-sm opacity-70">
        <Link to="/properties">Properties</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>
        <span className="ml-auto">© {new Date().getFullYear()} Damglotan Properties</span>
      </div>
    </footer>
  );
}
