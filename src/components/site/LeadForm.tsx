import { useState } from "react";
import { submitLead } from "@/lib/leads";
import { PROPERTIES, wa } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WaIcon } from "./WaIcon";
import { cn } from "@/lib/utils";

const INTERESTS = [...PROPERTIES.map((p) => p.name), "Advisory", "Relocation"];
const BUDGETS = ["Under ₦10M", "₦10M – ₦30M", "₦30M – ₦50M", "₦50M – ₦75M", "Above ₦75M"];

const field = "h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

export function LeadForm({ variant = "full", source, property, dark }: { variant?: "full" | "short" | "pricelist"; source: string; property?: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const [waLink, setWaLink] = useState<string>(wa());

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => { const v = String(f.get(k) ?? "").trim(); return v || undefined; };
    const name = get("name") ?? "";
    const phone = get("phone") ?? "";
    const interest = get("interest") ?? property;
    setError(null);
    try {
      submitLead({ name, phone, interest, budget: get("budget"), message: get("message"), property, source });
      const budget = get("budget");
      const msg = variant === "pricelist"
        ? `Hello Damglotan, I'm ${name} (${phone}). Please send me the price list and payment plans.`
        : `Hello Damglotan, I'm ${name} (${phone}). I'm interested in ${interest ?? "your properties"}.${budget ? ` Budget: ${budget}.` : ""}${get("message") ? " " + get("message") : ""}`;
      const link = wa(msg);
      setWaLink(link);
      setState("done");
      window.open(link, "_blank", "noopener");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error && err.message.includes("valid") ? err.message : "Please check your name and phone number, then try again.");
    }
  }

  if (state === "done") {
    return (
      <div className={cn("rounded-2xl p-6", dark ? "bg-primary-foreground/10 text-primary-foreground" : "bg-tint text-navy")}>
        <p className="font-display text-2xl">Got it, thank you.</p>
        <p className="mt-2 opacity-80">We've opened WhatsApp so you can say hello right away. If it didn't open, <a href={waLink} target="_blank" rel="noopener" className="underline">tap here to chat</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <div className={cn("grid gap-3", variant !== "full" && "sm:grid-cols-2")}>
        <label className="sr-only" htmlFor={`${source}-name`}>Your name</label>
        <input id={`${source}-name`} name="name" required maxLength={100} placeholder="Your name" className={field} autoComplete="name" />
        <label className="sr-only" htmlFor={`${source}-phone`}>Phone number</label>
        <input id={`${source}-phone`} name="phone" required maxLength={20} inputMode="tel" placeholder="Phone / WhatsApp number" className={field} autoComplete="tel" />
      </div>
      {variant === "full" && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <select name="interest" aria-label="What are you interested in?" className={field} defaultValue={property ?? ""}>
              <option value="" disabled>I'm interested in…</option>
              {INTERESTS.map((i) => <option key={i}>{i}</option>)}
            </select>
            <select name="budget" aria-label="Budget range" className={field} defaultValue="">
              <option value="" disabled>Budget range</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <textarea name="message" maxLength={1000} rows={3} placeholder="Anything we should know? (optional)" className={cn(field, "h-auto py-3")} />
        </>
      )}
      {error && <p role="alert" className={cn("text-sm", dark ? "text-primary-foreground" : "text-destructive")}>{error}</p>}
      <Button type="submit" size="xl" variant={dark ? "light" : "hero"} disabled={state === "sending"} className="w-full">
        <WaIcon /> {state === "sending" ? "Sending…" : variant === "pricelist" ? "Send me the price list" : "Send and chat on WhatsApp"}
      </Button>
    </form>
  );
}
