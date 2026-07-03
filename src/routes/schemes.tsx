import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Community Scheme Administration — Primo Properties" },
      { name: "description", content: "Sectional title and HOA administration by Primo Properties: trustee support, financial control, compliance." },
      { property: "og:title", content: "Body Corporate & HOA Administration — Primo" },
      { property: "og:description", content: "Independent, POPIA-compliant management for community schemes." },
    ],
  }),
  component: SchemesPage,
});

function SchemesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <span className="mono-eyebrow">Body corporates & HOAs</span>
      <h1 className="mt-3 max-w-4xl font-display text-5xl italic md:text-6xl">
        Community scheme administration — done independently.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Sectional Title and Home Owners' Association administration by a firm that puts trustees, not commissions,
        first. Forensic financial reporting, CSOS compliance, meeting management, insurance, and levy collection.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="bg-foreground p-8 text-background">
          <span className="mono-eyebrow !text-accent">Included</span>
          <ul className="mt-4 space-y-3 text-sm text-background/85">
            {[
              "Trustee & AGM support",
              "Monthly financial packs with independent audit trail",
              "CSOS levy administration",
              "Levy billing, collections & arrears escalation",
              "Insurance & maintenance coordination",
              "Utility recovery (see Utility Management)",
              "Rules review & member communication",
            ].map((x) => (
              <li key={x} className="flex gap-2"><span className="text-accent">▸</span> {x}</li>
            ))}
          </ul>
        </div>

        <LeadForm
          source="scheme-enquiry"
          serviceLine="community-scheme"
          branch="menlo-park"
          title="Body corporate / HOA enquiry"
          description="Tell us about your scheme — units, current administrator, and any pain points."
          extraFields={
            <>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Scheme name</span>
                <input name="scheme" className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Units</span>
                <input name="units" type="number" defaultValue={20} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
              </label>
            </>
          }
          submitLabel="Request handover proposal"
        />
      </div>
    </div>
  );
}
