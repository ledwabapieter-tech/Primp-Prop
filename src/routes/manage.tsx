import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/LeadForm";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/manage")({
  head: () => ({
    meta: [
      { title: "Property Management for Landlords — Primo Properties" },
      { name: "description", content: "Full-service rental management for individual landlords and portfolio investors across Pretoria and the Dolphin Coast." },
      { property: "og:title", content: "Property Management — Primo Properties" },
      { property: "og:description", content: "Tenant vetting, collections, maintenance, utility recovery. All under one mandate." },
    ],
  }),
  component: ManagePage,
});

const inclusions = [
  "POPIA-compliant tenant vetting & credit checks",
  "Automated rental collection & arrears management",
  "Proactive maintenance scheduling with vetted contractors",
  "Monthly landlord statements & annual tax pack",
  "Utility recovery and reconciliations",
  "Deposit & escrow administration",
];

function ManagePage() {
  return (
    <>
      <section className="px-6 pt-16">
        <div className="mx-auto max-w-7xl">
          <span className="mono-eyebrow">Landlords & investors</span>
          <h1 className="mt-3 max-w-4xl font-display text-5xl italic md:text-6xl">
            Recurring revenue, professionally managed.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Whether you own one investment property or a portfolio, Primo's management team runs it end-to-end.
            Tenant sourcing, collections, maintenance and utility recovery — with full landlord transparency.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-10 px-6 lg:grid-cols-[3fr_2fr]">
        <div>
          <span className="mono-eyebrow">What's included</span>
          <ul className="mt-6 space-y-4">
            {inclusions.map((i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="bg-surface p-6 ring-1 ring-border">
              <div className="font-display text-4xl italic text-accent">18</div>
              <div className="mt-2 text-sm font-semibold">Years managing SA property</div>
            </div>
            <div className="bg-surface p-6 ring-1 ring-border">
              <div className="font-display text-4xl italic text-accent">3</div>
              <div className="mt-2 text-sm font-semibold">Branches, one lead spine</div>
            </div>
            <div className="bg-surface p-6 ring-1 ring-border">
              <div className="font-display text-4xl italic text-accent">98%</div>
              <div className="mt-2 text-sm font-semibold">On-time collections rate</div>
            </div>
          </div>
        </div>

        <div>
          <LeadForm
            source="manage-enquiry"
            serviceLine="management"
            branch="menlo-park"
            title="Book a landlord consultation"
            description="Tell us about your property. A portfolio manager will call within one business day."
            extraFields={
              <label className="text-xs md:col-span-2">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Number of units</span>
                <input name="units" type="number" defaultValue={1} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
              </label>
            }
            submitLabel="Request consultation"
          />
        </div>
      </section>
    </>
  );
}
