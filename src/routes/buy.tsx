import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LeadForm } from "@/components/site/LeadForm";
import { properties, formatZAR } from "@/lib/mock-data";
import { PropertyCard } from "@/components/site/PropertyCard";

export const Route = createFileRoute("/buy")({
  head: () => ({
    meta: [
      { title: "Find Me a Property — Primo Properties" },
      { name: "description", content: "Tell Primo what you're looking for and receive matched property alerts." },
      { property: "og:title", content: "Buyer intake — Primo Properties" },
      { property: "og:description", content: "Get matched alerts for properties that fit your brief." },
    ],
  }),
  component: BuyPage,
});

function BuyPage() {
  const [step, setStep] = useState(1);
  const [q, setQ] = useState({ area: "Ballito", minBeds: 3, maxBudget: 5000000, mustHave: "Sea view" });

  const matches = properties.filter(
    (p) => p.bedrooms >= q.minBeds && p.priceZAR <= q.maxBudget,
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <span className="mono-eyebrow">Buyer intake</span>
      <h1 className="mt-3 font-display text-4xl italic md:text-5xl">Find me a property.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Answer three questions. Primo will send matched listings the moment they hit our books, before they
        syndicate to the portals.
      </p>

      <div className="mt-10">
        {step === 1 && (
          <div className="bg-surface p-8 ring-1 ring-border">
            <span className="mono-eyebrow">Step 01 · Where & what</span>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Area</span>
                <input value={q.area} onChange={(e) => setQ({ ...q, area: e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Min bedrooms</span>
                <input type="number" value={q.minBeds} onChange={(e) => setQ({ ...q, minBeds: +e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none" />
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Max budget</span>
                <input type="number" value={q.maxBudget} onChange={(e) => setQ({ ...q, maxBudget: +e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none" />
                <span className="mt-1 block font-mono text-[10px] text-accent">{formatZAR(q.maxBudget)}</span>
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Must-have</span>
                <input value={q.mustHave} onChange={(e) => setQ({ ...q, mustHave: e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
              </label>
            </div>
            <button onClick={() => setStep(2)} className="mt-8 w-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-accent hover:text-accent-foreground">
              See matched listings
            </button>
          </div>
        )}

        {step === 2 && (
          <>
            <div className="mb-8">
              <span className="mono-eyebrow">Step 02 · {matches.length} matches</span>
              <h2 className="mt-2 font-display text-3xl italic">Here's what fits your brief.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {matches.slice(0, 4).map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
            <button onClick={() => setStep(3)} className="mt-8 w-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-accent hover:text-accent-foreground">
              Send me alerts for future matches
            </button>
          </>
        )}

        {step === 3 && (
          <LeadForm
            source="buy-wizard"
            serviceLine="sales"
            branch={q.area.toLowerCase().includes("ballito") ? "ballito" : "menlo-park"}
            title="Property alerts"
            description="We'll notify you the moment a matching listing lands."
            defaultMessage={`Buyer brief: ${q.area}, ${q.minBeds}+ beds, budget ${formatZAR(q.maxBudget)}, must-have: ${q.mustHave}.`}
            submitLabel="Activate my alerts"
          />
        )}
      </div>
    </div>
  );
}
