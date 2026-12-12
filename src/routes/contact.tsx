import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { CONTACT, wa } from "@/lib/site";
import { LeadForm } from "@/components/site/LeadForm";
import { WaIcon } from "@/components/site/WaIcon";
import { Button } from "@/components/ui/button";

const T = "Contact Damglotan Properties | WhatsApp or call 0813 751 0491";
const D = "Book a free inspection or ask about payment plans. Chat on WhatsApp, call, or leave your details.";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Contact,
});

function Contact() {
  return (
    <section className="page-enter bg-fingerprint-light py-16 md:py-24">
      <div className="container-x grid gap-12 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow text-primary">Contact</p>
          <h1 className="mt-4 text-5xl md:text-7xl">Talk to a real person.</h1>
          <p className="mt-4 text-lg text-muted-foreground">Quickest answer is WhatsApp. We reply during working hours, and we never pressure you.</p>
          <div className="mt-8 grid gap-3">
            <Button asChild variant="hero" size="xl"><a href={wa()} target="_blank" rel="noopener"><WaIcon /> Chat on WhatsApp</a></Button>
            <Button asChild variant="outline" size="xl" className="rounded-xl border-primary font-semibold text-primary"><a href={CONTACT.tel}><Phone /> Call {CONTACT.phoneDisplay}</a></Button>
          </div>
          <dl className="mt-10 grid gap-4 text-[0.95rem]">
            <div><dt className="eyebrow text-muted-foreground">Email</dt><dd><a href={`mailto:${CONTACT.email}`} className="text-primary">{CONTACT.email}</a></dd></div>
            <div><dt className="eyebrow text-muted-foreground">Office</dt><dd>{CONTACT.address}</dd></div>
            <div><dt className="eyebrow text-muted-foreground">Social</dt><dd className="flex gap-4"><a className="text-primary" href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a><a className="text-primary" href={CONTACT.facebook} target="_blank" rel="noopener">Facebook</a><a className="text-primary" href={CONTACT.tiktok} target="_blank" rel="noopener">TikTok</a></dd></div>
          </dl>
          <iframe title="Office location" className="mt-6 h-56 w-full rounded-2xl border border-border" loading="lazy" src="https://www.google.com/maps?q=Kagoro+Close,+Garki,+Abuja&output=embed" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
          <h2 className="text-3xl">Leave your details</h2>
          <p className="mb-6 mt-2 text-muted-foreground">We'll open WhatsApp so you can say hello.</p>
          <LeadForm source="contact" />
          <p className="mt-6 text-sm text-muted-foreground">Developers, investors and partners: we welcome strategic partnerships and investment conversations. Message us on WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
