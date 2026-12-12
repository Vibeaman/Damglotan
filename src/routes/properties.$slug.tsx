import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { PROPERTIES, naira } from "@/lib/site";
import { PaymentCalculator, waFor } from "@/components/site/PropertyBits";
import { Lightbox } from "@/components/site/Lightbox";
import { LeadForm } from "@/components/site/LeadForm";
import { WaIcon } from "@/components/site/WaIcon";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/properties/$slug")({
  loader: ({ params }) => {
    const p = PROPERTIES.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = PROPERTIES.find((x) => x.slug === loaderData?.slug);
    if (!p) return { meta: [{ title: "Property not found | Damglotan" }, { name: "robots", content: "noindex" }] };
    const t = `${p.name}${p.location ? `, ${p.location}` : ""} | Damglotan Properties`;
    const d = `${p.short} Ask for current prices, location and availability.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: Detail,
});

function Detail() {
  const { slug } = Route.useLoaderData();
  const p = PROPERTIES.find((x) => x.slug === slug);
  const [lb, setLb] = useState<number | null>(null);
  if (!p) return null;
  const deposit = p.deposit;
  return (
    <>
      <section className="page-enter container-x pt-6">
        <Link to="/properties" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary"><ArrowLeft className="size-4" /> All properties</Link>
        <div className="mt-2 grid gap-2">
          {p.images.slice(0, 5).map((img, i) => (
            <Button key={i} variant="ghost" onClick={() => setLb(i)} aria-label={`Open photo ${i + 1}`} className="relative h-auto w-full overflow-hidden rounded-2xl p-0">
              <img src={img} alt={`${p.name} — ${p.imageNote.toLowerCase()}`} loading={i ? "lazy" : "eager"} className="aspect-[4/3] max-h-[620px] w-full bg-tint object-contain" />
              <span className="absolute bottom-4 left-4 rounded-md bg-background px-3 py-1 text-xs font-semibold text-navy">{p.imageNote}</span>
            </Button>
          ))}
        </div>
        <Lightbox images={p.images} index={lb} onIndex={setLb} alt={p.name} />
      </section>

      <section className="container-x grid gap-10 py-10 md:grid-cols-[1.2fr_1fr] md:py-16">
        <div>
          <p className="eyebrow text-primary">{p.location || p.kind}</p>
          <h1 className="mt-3 text-5xl md:text-6xl">{p.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{p.short}</p>
          {deposit !== undefined && <div className="mt-6 flex flex-wrap gap-8">
            {p.outright ? <div><p className="text-sm text-muted-foreground">Outright price</p><p className="font-display text-4xl font-semibold text-navy">{naira(p.outright)}</p></div> : null}
            <div><p className="text-sm text-muted-foreground">Initial deposit</p><p className="font-display text-4xl font-semibold text-primary">{naira(deposit)}</p></div>
          </div>}

          {p.plans.length > 0 && deposit !== undefined && (
            <div className="mt-10">
              <h2 className="text-3xl">Payment plan</h2>
              <table className="mt-4 w-full overflow-hidden rounded-xl border border-border text-left">
                <thead className="bg-tint text-sm text-navy"><tr><th className="p-3">Plan</th><th className="p-3">Total price</th><th className="p-3">Deposit</th></tr></thead>
                <tbody>
                  {p.plans.map((pl) => (
                    <tr key={pl.label} className="border-t border-border"><td className="p-3 font-semibold">{pl.label}{pl.months === 6 ? " (outright)" : ""}</td><td className="p-3">{naira(pl.total)}</td><td className="p-3">{naira(deposit)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h2 className="mt-10 text-3xl">Exterior details</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.features.map((f) => <li key={f} className="flex items-center gap-3 rounded-xl bg-tint px-4 py-3"><Check className="size-5 text-primary" />{f}</li>)}
          </ul>
        </div>
        <aside className="grid content-start gap-6 md:sticky md:top-24">
          {p.plans.length > 0 ? <PaymentCalculator p={p} /> : (
            <div className="bg-fingerprint rounded-2xl bg-primary p-6 text-primary-foreground shadow-lift">
              <p className="font-display text-3xl">Ask for the full details.</p>
              <p className="mt-3 opacity-90">Contact us to confirm the location, bedroom count, current price, payment options and availability for this property.</p>
            </div>
          )}
          <Button asChild variant="hero" size="xl"><a href={waFor(p)} target="_blank" rel="noopener"><WaIcon /> Ask about this property</a></Button>
          <div className="rounded-2xl border border-border p-5"><p className="mb-3 font-semibold">Or message us on WhatsApp</p><LeadForm variant="short" source="property-detail" property={p.name} /></div>
        </aside>
      </section>
    </>
  );
}
