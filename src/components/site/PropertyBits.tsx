import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BADGES, naira, nairaShort, wa, type Property } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WaIcon } from "./WaIcon";
import { cn } from "@/lib/utils";

export function Badges({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {BADGES.limitedUnits && <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-navy shadow-soft">Limited units</span>}
      {BADGES.inspectionSaturday && <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-soft">Inspection this Saturday</span>}
    </div>
  );
}

export function waFor(p: Property) {
  return wa(`Hello, I'm interested in the ${p.name}. Please send the location, bedroom count, current price and availability.`);
}

export function PropertyCard({ p, large }: { p: Property; large?: boolean }) {
  return (
    <article className="lift group overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <Link to="/properties/$slug" params={{ slug: p.slug }} className="relative block">
        <img src={p.images[0]} alt={`${p.name}, ${p.kind}`} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100", large ? "aspect-[4/3]" : "aspect-[16/11]")} />
        <span className="absolute bottom-3 left-3 rounded-md bg-background px-3 py-1 text-xs font-semibold text-navy">{p.imageNote}</span>
      </Link>
      <div className="p-5 md:p-6">
        <p className="eyebrow text-primary">{p.kind}</p>
        <h3 className="mt-2 text-3xl">{p.name}</h3>
        <p className="mt-3 text-sm text-muted-foreground">{p.short}</p>
        {p.deposit !== undefined && <div className="mt-4 flex items-end gap-6">
          {p.outright ? (
            <div><p className="text-sm text-muted-foreground">Outright</p><p className="font-display text-3xl font-semibold text-navy">{nairaShort(p.outright)}</p></div>
          ) : null}
          <div><p className="text-sm text-muted-foreground">Deposit from</p><p className="font-display text-3xl font-semibold text-primary">{nairaShort(p.deposit)}</p></div>
        </div>}
        {p.plans.length > 0 && (
          <div className="mt-5 grid grid-cols-4 overflow-hidden rounded-xl border border-border text-center text-sm">
            {p.plans.map((pl) => (
              <div key={pl.label} className="border-r border-border last:border-r-0">
                <div className="bg-tint px-1 py-1.5 text-xs font-semibold text-navy">{pl.label}</div>
                <div className="px-1 py-2 font-semibold">{nairaShort(pl.total)}</div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link to="/properties/$slug" params={{ slug: p.slug }} className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary">View property <ArrowRight className="size-4" /></Link>
          <Button asChild variant="hero"><a href={waFor(p)} target="_blank" rel="noopener"><WaIcon className="size-4" /> Ask</a></Button>
        </div>
      </div>
    </article>
  );
}

export function PaymentCalculator({ p }: { p: Property }) {
  const [idx, setIdx] = useState(1);
  const plan = p.plans[idx];
  if (!plan || p.deposit === undefined) return null;
  const balance = plan.total - p.deposit;
  const monthly = balance / plan.months;
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft md:p-7">
      <h3 className="text-2xl">Work out your plan</h3>
      <div className="mt-4 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Payment plan">
        {p.plans.map((pl, i) => (
          <button key={pl.label} role="radio" aria-checked={i === idx} onClick={() => setIdx(i)}
            className={cn("min-h-11 rounded-xl border px-1 text-sm font-semibold", i === idx ? "border-primary bg-primary text-primary-foreground" : "border-border bg-tint text-navy")}>{pl.label}</button>
        ))}
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-4">
        <div><dt className="text-sm text-muted-foreground">Total price</dt><dd className="font-display text-xl font-semibold break-words sm:text-2xl">{naira(plan.total)}</dd></div>
        <div><dt className="text-sm text-muted-foreground">Initial deposit</dt><dd className="font-display text-xl font-semibold break-words sm:text-2xl text-primary">{naira(p.deposit)}</dd></div>
        <div><dt className="text-sm text-muted-foreground">Balance</dt><dd className="font-display text-xl font-semibold break-words sm:text-2xl">{naira(balance)}</dd></div>
        <div><dt className="text-sm text-muted-foreground">About per month</dt><dd className="font-display text-xl font-semibold break-words sm:text-2xl">{naira(monthly)}</dd></div>
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">Monthly figure is an estimate, spreading the balance evenly over {plan.months} months. Your exact schedule is agreed in writing.</p>
      <a href={wa(`Hello, I'm interested in the ${p.name} on the ${plan.label} plan.`)} target="_blank" rel="noopener" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-navy"><WaIcon /> Start this plan on WhatsApp</a>
    </div>
  );
}
