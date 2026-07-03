import { createFileRoute } from "@tanstack/react-router";
import { branches, type Branch } from "@/lib/mock-data";
import { LeadForm } from "@/components/site/LeadForm";
import { MapPin, Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Primo Properties — Pretoria & Ballito" },
      { name: "description", content: "Reach Primo Properties at any of our three branches." },
      { property: "og:title", content: "Contact Primo Properties" },
      { property: "og:description", content: "Head Office Menlo Park, Pretoria CBD, and Ballito Dolphin Coast." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <span className="mono-eyebrow">Contact</span>
      <h1 className="mt-3 font-display text-5xl italic">Three branches, one Primo.</h1>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {(Object.entries(branches) as [Branch, (typeof branches)[Branch]][]).map(([k, b]) => (
          <div key={k} className="bg-surface p-6 ring-1 ring-border">
            <span className="mono-eyebrow">{k.replace("-", " ")}</span>
            <div className="mt-3 font-semibold">{b.name}</div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> {b.address}</div>
              <a href={`tel:${b.phone}`} className="flex items-center gap-2 hover:text-accent"><Phone className="size-4 text-accent" /> {b.phone}</a>
              <a href={`mailto:${b.email}`} className="flex items-center gap-2 hover:text-accent"><Mail className="size-4 text-accent" /> {b.email}</a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 max-w-2xl">
        <LeadForm
          source="hero-search"
          serviceLine="sales"
          branch="menlo-park"
          title="Send us a message"
          description="We'll route your message to the right branch and reply within one business day."
          submitLabel="Send message"
        />
      </div>
    </div>
  );
}
