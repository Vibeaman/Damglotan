import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ceo from "@/assets/ceo-adetutu-portrait.jpg";
import cac from "@/assets/cac-certificate.jpg";
import office from "@/assets/office-sign.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Lightbox } from "@/components/site/Lightbox";
import { CONTACT } from "@/lib/site";

const T = "About Damglotan Properties | Our story, vision and founder";
const D = "Led by Princess Adetutu Makanjuola Kolebaje, with over two decades in business, Damglotan Properties helps Nigerians own genuine property with clear plans.";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: About,
});

const GOALS = [
  "Make genuine property ownership possible for everyday Nigerians.",
  "Offer payment plans that fit real salaries and real businesses.",
  "Protect every client from fake agents and fraudulent land deals.",
  "Give honest, professional advice before every purchase.",
  "Serve Nigerians abroad as well as we serve those at home.",
  "Teach people how property builds long-term wealth.",
  "Deliver communities with real infrastructure, not just plots.",
  "Stay with every client until they hold their keys and documents.",
];
const SKILLS = ["Real Estate Sales", "Property Investment & Advisory", "Client Relationship Management", "Market Research", "Sales Strategy & Negotiation", "Business Management", "Strategic Partnerships"];
const VALUES = ["Integrity", "Trust", "Professionalism", "Customer Satisfaction", "Innovation", "Education", "Excellence"];

function About() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <>
      <section className="page-enter py-16 md:py-24">
        <div className="container-x grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div><p className="eyebrow text-primary">Our story</p><h1 className="mt-4 text-5xl md:text-7xl">We started because too many people were getting burnt.</h1></div>
          <p className="text-lg text-muted-foreground">Since 2023, Damglotan Properties has helped salary earners, young families, business owners and Nigerians abroad buy property without the fear. We check every deal first, put every plan in writing, and pick up the phone when you call.</p>
        </div>
      </section>
      <img src={office} alt="Damglotan Properties office" className="page-enter h-[50svh] w-full object-cover" style={{ animationDelay: "120ms" }} />

      <section className="bg-tint py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl bg-background p-7 shadow-soft"><p className="eyebrow text-primary">Vision</p><p className="mt-4 font-display text-2xl leading-snug">To become one of the most trusted and recognised real estate consultancy companies, renowned for transforming the property ownership experience through innovative solutions, professional excellence, accessibility and integrity.</p></Reveal>
          <Reveal delay={100} className="bg-fingerprint rounded-2xl bg-primary p-7 text-primary-foreground shadow-lift"><p className="eyebrow opacity-80">Mission</p><p className="mt-4 font-display text-2xl leading-snug">To simplify property ownership and real estate investment by providing genuine and affordable property opportunities, professional advisory services, flexible payment solutions and reliable information.</p></Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-4xl md:text-5xl">Our 8 goals.</h2>
          <ol className="divide-y divide-border border-y border-border">
            {GOALS.map((g, i) => <Reveal as="li" key={g} delay={i * 40} className="flex gap-6 py-5"><span className="font-display text-3xl text-primary">{String(i + 1).padStart(2, "0")}</span><p className="text-lg">{g}</p></Reveal>)}
          </ol>
        </div>
      </section>

      <section className="bg-fingerprint bg-navy py-20 text-navy-foreground">
        <div className="container-x">
          <p className="eyebrow opacity-70">Core values</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-display text-3xl md:text-5xl">
            {VALUES.map((v, i) => <li key={v}>{v}{i < VALUES.length - 1 && <span className="ml-8 opacity-30">/</span>}</li>)}
          </ul>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div><h3 className="text-2xl">Service philosophy</h3><p className="mt-3 opacity-85">Treat every client like family. Explain things plainly. Never push anyone into a deal they don't understand.</p></div>
            <div><h3 className="text-2xl">Our commitment</h3><p className="mt-3 opacity-85">Verified properties, documents before payment, written plans and support until you have your keys. Every time.</p></div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <img src={ceo} alt="Princess Adetutu Makanjuola Kolebaje" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lift" />
          <div>
            <p className="eyebrow text-primary">Founder & CEO</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Princess Adetutu Makanjuola Kolebaje</h2>
            <p className="mt-6 text-lg text-muted-foreground">I am an entrepreneur, business analyst and real estate consultant, and the Founder & CEO of Damglotan Nigeria Resources Limited. Over more than two decades in business, I have worked across operations, commercial activities and strategy, and learned how to spot opportunities and turn them into value.</p>
            <p className="mt-4 text-lg text-muted-foreground">Since 2023 I have focused on real estate through Damglotan Properties, the real estate arm of the company in Abuja. I work with property developers to connect individuals, families and investors with genuine property opportunities, and I help people make informed decisions, reach homeownership and build long-term wealth.</p>
            <p className="mt-4 text-lg text-muted-foreground">I believe lasting success is built on integrity, knowledge and consistency. My vision is to build a reputable real estate brand and make property ownership and investment more accessible.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SKILLS.map((s) => <li key={s} className="rounded-full bg-tint px-4 py-2 text-sm font-medium text-navy">{s}</li>)}
            </ul>
            <blockquote className="mt-8 border-l-4 border-primary pl-6 font-display text-2xl italic text-navy">"Real estate is not just about acquiring properties; it is about creating opportunities, building wealth and securing the future."</blockquote>
            <p className="mt-6 text-lg font-semibold text-navy">Let's connect, collaborate and create lasting value.</p>
          </div>
        </div>
      </section>

      <section className="bg-tint py-20">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div><p className="eyebrow text-primary">Registered and accountable</p><h2 className="mt-4 text-4xl">Registered with the Corporate Affairs Commission.</h2><p className="mt-4 text-lg text-muted-foreground">Company registration {CONTACT.rcNumber}, incorporated October 2021 under the Companies and Allied Matters Act 2020.</p></div>
          <button onClick={() => setLb(0)} className="lift rounded-2xl bg-background p-3 shadow-soft" aria-label="View CAC certificate"><img src={cac} alt="CAC Certificate of Incorporation" loading="lazy" className="w-full rounded-xl" /></button>
          <Lightbox images={[cac]} index={lb} onIndex={setLb} alt="CAC certificate" />
        </div>
      </section>
    </>
  );
}
