import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import ceo from "@/assets/ceo-adetutu-portrait.jpg";
import cac from "@/assets/cac-certificate.jpg";
import office from "@/assets/office-sign.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { WaIcon } from "@/components/site/WaIcon";
import { Lightbox } from "@/components/site/Lightbox";
import { LeadForm } from "@/components/site/LeadForm";
import { PropertyCard } from "@/components/site/PropertyBits";
import { AMENITIES, CLIENT_REVIEWS, CONTACT, FOUNDED_YEAR, PROPERTIES, naira, wa } from "@/lib/site";

const TITLE = "Stop paying rent. Start owning. | Damglotan Properties";
const DESC = "Explore detached, semi-detached and terraced homes, plus apartments, with Damglotan Properties. Ask about locations, availability and payment options.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESC },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <RentVsOwn />
      <Featured />
      <Amenities />
      <Trust />
      <Timeline />
      <Founder />
      <Proof />
      <Faq />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      <img src={PROPERTIES[0]?.images[0]} alt="Architectural illustration of a detached duplex" className="hero-image absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
      <div className="overlay-hero absolute inset-0 -z-10" />
      <div className="bg-fingerprint motion-pattern absolute inset-0 -z-10 opacity-60" />
      <svg aria-hidden="true" viewBox="0 0 400 380" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hero-line-art pointer-events-none absolute -bottom-8 right-[4%] -z-10 hidden w-[25rem] text-navy-foreground/25 lg:block">
        <path pathLength={1} className="hero-draw" d="M36 176L198 54L364 176" />
        <path pathLength={1} className="hero-draw" style={{ animationDelay: "0.65s" }} d="M70 154V330H330V154M98 190H302M200 120V190" />
        <path pathLength={1} className="hero-draw" style={{ animationDelay: "0.85s" }} d="M102 214H174V330M212 214H292V330M182 330V246H218V330" />
        <path pathLength={1} className="hero-draw" style={{ animationDelay: "1.05s" }} d="M116 232H158V278H116ZM228 232H276V278H228Z" />
      </svg>
      <div className="container-x flex min-h-[88svh] flex-col justify-end pb-14 pt-24 md:min-h-[80vh] md:justify-center md:pb-24">
        <p className="hero-enter eyebrow opacity-80">Damglotan Properties · Since 2021</p>
        <h1 className="hero-enter mt-4 max-w-3xl text-[3.25rem] leading-[0.98] md:text-[5.5rem]" style={{ animationDelay: "90ms" }}>Stop paying rent.<br /><em className="font-medium">Start owning.</em></h1>
        <p className="hero-enter mt-6 max-w-xl text-lg opacity-90 md:text-xl" style={{ animationDelay: "180ms" }}>Detached homes, semi-detached homes, terraces and apartments. Find the home that suits you, then ask us for its location, current price and payment options.</p>
        <div className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "260ms" }}>
          <Button asChild variant="light" size="xl"><a href={wa("Hello Damglotan, I'd like to book a free inspection.")} target="_blank" rel="noopener">Book a Free Inspection <ArrowRight /></a></Button>
          <Button asChild variant="ghostLight" size="xl"><a href={wa()} target="_blank" rel="noopener"><WaIcon /> Chat on WhatsApp</a></Button>
        </div>
        <ul className="hero-enter mt-8 flex flex-wrap gap-2 text-sm" style={{ animationDelay: "340ms" }}>
          {["CAC Registered", "Verified Properties", "Flexible Payment Plans", "Since 2021"].map((c) => (
            <li key={c} className="flex items-center gap-1.5 rounded-full border border-navy-foreground/25 bg-navy/40 px-3 py-1.5 backdrop-blur"><Check className="size-4" />{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Problem() {
  const fears = [
    ["Fake agents", "Someone shows you land that isn't theirs to sell."],
    ["Land sold twice", "You pay, then three other people show up with the same papers."],
    ["Hidden charges", "The price you agreed suddenly has five new fees attached."],
    ["Rent forever", "Ten years of rent receipts, and nothing to show for it."],
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <Reveal>
          <p className="eyebrow text-primary">Let's be honest</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Buying property in Nigeria shouldn't feel like a gamble.</h2>
        </Reveal>
        <div>
          <ul className="divide-y divide-border border-y border-border">
            {fears.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80} className="flex gap-5 py-5">
                <span className="font-display text-2xl text-primary/40">0{i + 1}</span>
                <div><p className="text-xl font-semibold">{t}</p><p className="text-muted-foreground">{d}</p></div>
              </Reveal>
            ))}
          </ul>
          <Reveal><p className="mt-8 font-display text-2xl text-navy md:text-3xl">We built Damglotan so you never have to deal with that.</p></Reveal>
        </div>
      </div>
    </section>
  );
}

function RentVsOwn() {
  const [rent, setRent] = useState(1_500_000);
  return (
    <section className="bg-tint py-20 md:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-primary">Rent vs own</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Where is your rent going?</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
            <label htmlFor="rent" className="font-semibold">Your yearly rent</label>
            <div className="mt-3 flex h-14 items-center rounded-xl border border-input bg-background px-4 focus-within:ring-2 focus-within:ring-ring">
              <span className="font-display text-2xl text-muted-foreground">₦</span>
              <input id="rent" inputMode="numeric" value={rent.toLocaleString("en-NG")} onChange={(e) => setRent(Math.min(100_000_000, Number(e.target.value.replace(/\D/g, "")) || 0))} className="w-full bg-transparent px-2 font-display text-2xl outline-none" />
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><p className="text-sm text-muted-foreground">Rent paid in 5 years</p><p className="font-display text-3xl font-semibold">{naira(rent * 5)}</p></div>
              <div><p className="text-sm text-muted-foreground">Rent paid in 10 years</p><p className="font-display text-3xl font-semibold">{naira(rent * 10)}</p></div>
            </div>
            <p className="mt-4 text-muted-foreground">And at the end? Nothing with your name on it.</p>
          </div>
          <div className="bg-fingerprint flex flex-col justify-between rounded-2xl bg-primary p-6 text-primary-foreground shadow-lift md:p-8">
            <div>
              <p className="eyebrow opacity-80">Or</p>
              <p className="mt-3 font-display text-3xl md:text-4xl">Put your next move towards a home of your own.</p>
              <p className="mt-4 opacity-90">Choose the kind of home you want, then talk to us about its current price and payment options before making a commitment.</p>
            </div>
            <Button asChild variant="light" size="xl" className="mt-8 self-start"><Link to="/properties">Explore homes <ArrowRight /></Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const homes = PROPERTIES;
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow text-primary">Find your home</p><h2 className="mt-4 text-4xl md:text-6xl">A home for your next chapter.</h2></div>
          <Link to="/properties" className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary">All properties <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {homes.map((p, i) => <Reveal key={p.slug} delay={i * 100}><PropertyCard p={p} large /></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  const [showAll, setShowAll] = useState(false);
  const visibleAmenities = showAll ? AMENITIES : AMENITIES.slice(0, 3);

  return (
    <section className="bg-fingerprint motion-pattern overflow-hidden bg-navy py-20 text-navy-foreground md:py-28">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
        <Reveal>
          <p className="eyebrow opacity-70">Life inside our estates</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Everyday essentials, close to home.</h2>
        </Reveal>
        <Reveal className="md:text-right">
          <p className="text-lg opacity-90">Our homes are planned around the amenities that make daily life easier. Ask us what is available at each estate.</p>
          <Button asChild variant="light" size="xl" className="mt-6"><Link to="/properties">Explore our homes <ArrowRight /></Link></Button>
        </Reveal>
      </div>
      <div id="estate-amenities" className="container-x mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleAmenities.map((a, i) => (
          <article key={a.name} className="amenity-enter lift group relative aspect-[4/3] overflow-hidden rounded-2xl bg-primary" style={{ animationDelay: `${(i % 3) * 70}ms` }}>
            <img src={a.img} alt={a.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <div className="overlay-bottom absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-2xl leading-tight">{a.name}</h3>
              <p className="mt-1 text-sm opacity-85">{a.line}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="container-x mt-8 text-center">
        <Button
          type="button"
          variant="light"
          size="xl"
          aria-expanded={showAll}
          aria-controls="estate-amenities"
          onClick={() => setShowAll((current) => !current)}
        >
          {showAll ? "Show fewer amenities" : `See ${AMENITIES.length - 3} more amenities`}
          <ArrowRight className={showAll ? "-rotate-90" : "rotate-90"} />
        </Button>
      </div>
      <p className="container-x mt-6 text-sm opacity-70">Amenity images are illustrative. Availability varies by estate.</p>
    </section>
  );
}

function Trust() {
  const [open, setOpen] = useState<number | null>(null);
  const steps = [
    "We only sell verified properties.",
    "You see the documents before you pay.",
    "You inspect the site first.",
    "Clear payment plans in writing, no hidden charges.",
    "We guide you until you have your keys.",
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <div>
          <Reveal><p className="eyebrow text-primary">Why people trust us</p><h2 className="mt-4 text-4xl md:text-6xl">How we protect you.</h2></Reveal>
          <ol className="mt-10 grid gap-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 70} className="flex items-baseline gap-5">
                <span className="font-display text-5xl font-semibold text-primary md:text-6xl">{i + 1}</span>
                <p className="text-xl md:text-2xl">{s}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="relative">
          <button onClick={() => setOpen(0)} className="lift block w-full overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-soft" aria-label="View CAC certificate">
            <img src={cac} alt="Certificate of Incorporation from the Corporate Affairs Commission" loading="lazy" className="w-full rounded-xl" />
          </button>
          <p className="mt-4 text-sm text-muted-foreground">Registered with the Corporate Affairs Commission, {CONTACT.rcNumber}. Tap to view.</p>
          <Lightbox images={[cac]} index={open} onIndex={setOpen} alt="CAC certificate" />
        </Reveal>
      </div>
    </section>
  );
}

function Timeline() {
  const steps = [
    ["Chat with us", "Tell us your budget and where you want to live."],
    ["Inspect the site", "Come see it. Touch the walls. Walk the roads."],
    ["Choose your plan", "Agree the price and payment schedule in writing."],
    ["Own your property", "Pay off, collect your documents and keys."],
  ];
  return (
    <section className="bg-tint py-20 md:py-28">
      <div className="container-x">
        <Reveal><p className="eyebrow text-primary">From enquiry to keys</p><h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">Four steps. No surprises.</h2></Reveal>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          <div className="absolute left-5 top-0 h-full w-px bg-primary/25 md:left-0 md:top-5 md:h-px md:w-full" aria-hidden="true" />
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 100} className="relative pl-16 md:pl-0 md:pt-16">
              <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full bg-primary font-semibold text-primary-foreground shadow-soft">{i + 1}</span>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal className="relative">
          <img src={ceo} alt="Princess Adetutu Makanjuola Kolebaje, Founder and CEO of Damglotan Properties" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lift" />
          <img src={office} alt="Damglotan logo on the office wall" loading="lazy" className="absolute -bottom-6 -right-3 hidden w-40 rounded-xl border-4 border-background shadow-lift md:block" />
        </Reveal>
        <Reveal>
          <p className="eyebrow text-primary">Meet the founder</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Princess Adetutu Makanjuola Kolebaje</h2>
          <p className="mt-2 text-muted-foreground">Founder & CEO</p>
          <blockquote className="mt-8 border-l-4 border-primary pl-6 font-display text-2xl italic leading-snug text-navy md:text-3xl">
            "Real estate is not just about acquiring properties; it is about creating opportunities, building wealth and securing the future."
          </blockquote>
          <p className="mt-8 text-lg text-muted-foreground">She started Damglotan in 2021 after seeing too many hardworking people lose money to fake deals. Her rule is simple: if she wouldn't buy it for her own family, she won't sell it to yours.</p>
          <Link to="/about" className="mt-6 inline-flex min-h-11 items-center gap-1 font-semibold text-primary">Our story <ArrowRight className="size-4" /></Link>
        </Reveal>
      </div>
    </section>
  );
}

function Proof() {
  const grid = PROPERTIES.flatMap((p) => p.images);
  return (
    <section className="bg-tint py-20 md:py-28">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow text-primary">{CLIENT_REVIEWS.length > 0 ? "Real people" : "Our work"}</p><h2 className="mt-4 text-4xl md:text-6xl">{CLIENT_REVIEWS.length > 0 ? "What our clients say." : "Homes worth a closer look."}</h2></div>
          <p className="font-display text-5xl font-semibold text-primary">Since {FOUNDED_YEAR}</p>
        </Reveal>
        {CLIENT_REVIEWS.length > 0 && <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:px-0">
          {CLIENT_REVIEWS.map(({ name: n, property: p, quote: q }, i) => (
            <figure key={i} className="lift w-[82vw] max-w-sm shrink-0 snap-start rounded-2xl border border-border bg-card p-6 shadow-soft md:w-auto">
              <blockquote className="text-lg">"{q}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-accent font-semibold text-navy">{n.charAt(0)}</span>
                <span><span className="block font-semibold">{n}</span><span className="text-sm text-muted-foreground">{p}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>}
        <div className="mt-14 flex items-center justify-between">
          <p className="font-semibold">Follow the work on Instagram</p>
          <a href={CONTACT.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-primary">{CONTACT.handle}</a>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {grid.map((g, i) => (
            <a key={i} href={CONTACT.instagram} target="_blank" rel="noopener" className="lift block overflow-hidden rounded-xl"><img src={g} alt="Damglotan on Instagram" loading="lazy" className="aspect-square w-full object-cover" /></a>
          ))}
        </div>
      </div>
    </section>
  );
}

export const FAQS: [string, string][] = [
  ["Are your properties genuine?", "Yes. We only sell properties we have verified ourselves. You will see the title documents and visit the site before you pay anything."],
  ["What documents will I get?", "You get a receipt for every payment, a contract of sale, and the allocation letter. Survey and deed details are shared per property. [Policy detail: list exact title documents here]"],
  ["Can I pay in installments?", "Payment options depend on the property. Ask us for the current price, deposit and schedule for the home you choose. Every agreed plan is written down before you start."],
  ["Is the deposit refundable?", "[Policy detail: state your refund rules, e.g. refundable within X days, minus Y%]. We'll explain it clearly before you pay, and it's in your contract."],
  ["Can I inspect before paying?", "Please do. We run free inspections, usually on Saturdays. Book on WhatsApp and we'll share the meeting point."],
  ["I live abroad, can I buy?", "Yes. Many of our clients are Nigerians abroad. We do video inspections, send documents digitally, and give you regular site updates."],
  ["What happens if I miss a payment?", "Talk to us first. Life happens. [Policy detail: grace period and any late fee]. We'd rather adjust your plan than see you lose your home."],
];

function Faq() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <Reveal><p className="eyebrow text-primary">Straight answers</p><h2 className="mt-4 text-4xl md:text-6xl">Questions people actually ask.</h2></Reveal>
        <Accordion type="single" collapsible className="border-t border-border">
          {FAQS.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="py-5 text-left text-lg font-semibold hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-fingerprint bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-4xl md:text-6xl">Ready to own your place? Let's talk today.</h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="light" size="xl"><a href={wa()} target="_blank" rel="noopener"><WaIcon /> WhatsApp us</a></Button>
            <Button asChild variant="ghostLight" size="xl"><a href={CONTACT.tel}><Phone /> Call {CONTACT.phoneDisplay}</a></Button>
          </div>
        </div>
        <div className="rounded-2xl bg-background p-5 text-foreground shadow-lift md:p-7">
          <p className="mb-4 font-display text-2xl text-navy">Or leave your details</p>
          <LeadForm source="home-final-cta" />
        </div>
      </div>
    </section>
  );
}
