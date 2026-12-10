import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROPERTIES } from "@/lib/site";
import { PropertyCard } from "@/components/site/PropertyBits";
import { LeadForm } from "@/components/site/LeadForm";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const T = "Properties & payment plans | Damglotan Properties";
const D = "Explore detached homes, semi-detached homes, terraced homes and apartments with Damglotan Properties. Ask for current prices and locations.";
export const Route = createFileRoute("/properties/")({
  head: () => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Properties,
});

const FILTERS = ["All", "Detached", "Semi-detached", "Terraced", "Apartments"] as const;

function Properties() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = PROPERTIES.filter((p) => f === "All" || p.kind === f);
  return (
    <>
      <section className="page-enter bg-fingerprint-light bg-tint pb-12 pt-16 md:pt-24">
        <div className="container-x">
          <p className="eyebrow text-primary">Properties</p>
          <h1 className="mt-4 max-w-3xl text-5xl md:text-7xl">Find your kind of home.</h1>
          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter properties">
            {FILTERS.map((x) => (
              <Button key={x} variant="outline" role="tab" aria-selected={f === x} onClick={() => setF(x)}
                className={cn("min-h-11 shrink-0 rounded-full border px-5 font-semibold", f === x ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-navy")}>{x}</Button>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <Reveal key={p.slug} delay={i * 70}><PropertyCard p={p} /></Reveal>)}
        </div>
      </section>
      <section className="pb-20">
        <Reveal className="container-x">
          <div className="grid gap-6 rounded-2xl border border-border bg-tint p-6 md:grid-cols-[1fr_1.3fr] md:items-center md:p-10">
            <div><h2 className="text-3xl md:text-4xl">Get the price list and payment plans on WhatsApp.</h2><p className="mt-2 text-muted-foreground">Two fields. No spam. We send it straight to your phone.</p></div>
            <LeadForm variant="pricelist" source="properties-pricelist" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
