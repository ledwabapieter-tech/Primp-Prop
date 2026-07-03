import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/utility")({
  head: () => ({
    meta: [
      { title: "Utility Management — Primo Properties" },
      { name: "description", content: "Smart metering, recovery audits, and municipality dispute resolution for landlords and body corporates." },
    ],
  }),
  component: UtilityPage,
});

function UtilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <span className="mono-eyebrow">Utility Management</span>
      <h1 className="mt-3 font-display text-5xl italic">Stop the leakage.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        In multi-unit schemes and rental portfolios, water and electricity recovery is where returns quietly
        disappear. Primo's utility team handles metering, billing reconciliation, and municipality disputes.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { t: "Smart metering", d: "Sub-meter installation, monthly reads, tenant billing." },
          { t: "Recovery audits", d: "Line-by-line reconciliation of municipal invoices." },
          { t: "Dispute resolution", d: "Formal municipal engagement to reverse over-charges." },
        ].map((s) => (
          <div key={s.t} className="bg-surface p-6 ring-1 ring-border">
            <h3 className="font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-12">
        <LeadForm
          source="manage-enquiry"
          serviceLine="utility"
          branch="menlo-park"
          title="Utility management enquiry"
          submitLabel="Request audit"
        />
      </div>
    </div>
  );
}
