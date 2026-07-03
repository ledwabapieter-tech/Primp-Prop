import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { useLeadSpine, type Lead, type LeadStage } from "@/lib/lead-spine";
import { Trash2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/leads")({
  head: () => ({
    meta: [
      { title: "Internal · Lead Spine — Primo Properties" },
      { name: "description", content: "Unified lead spine — every enquiry from every capture point, in one funnel." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LeadsPage,
});

const stages: { id: LeadStage; label: string }[] = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "qualified", label: "Qualified" },
  { id: "booked", label: "Booked" },
  { id: "won", label: "Won" },
  { id: "lost", label: "Lost" },
];

const sourceLabels: Record<string, string> = {
  "hero-search": "Hero Search",
  "property-enquiry": "Property Enquiry",
  "book-viewing": "Book Viewing",
  "sell-flow": "Sell Flow",
  "buy-wizard": "Buy Wizard",
  "manage-enquiry": "Landlord",
  "scheme-enquiry": "Scheme",
  "attorney-connect": "Attorney Connect",
  "book-appointment": "Booking",
  chatbot: "Chatbot",
  "alerts-signup": "Alerts",
};

function LeadCard({ lead }: { lead: Lead }) {
  const { moveLead } = useLeadSpine();
  const next = stages[stages.findIndex((s) => s.id === lead.stage) + 1];
  return (
    <div className="border-l-2 border-accent bg-surface p-3 text-xs ring-1 ring-border">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
          {sourceLabels[lead.source] ?? lead.source}
        </span>
        <span className="font-mono text-[9px] text-muted-foreground">
          {new Date(lead.createdAt).toLocaleDateString("en-ZA", { month: "short", day: "numeric" })}
        </span>
      </div>
      <div className="mt-1.5 font-semibold text-foreground">{lead.name}</div>
      <div className="text-[11px] text-muted-foreground">{lead.email}</div>
      {lead.message && <p className="mt-2 text-[11px] italic text-foreground/70">"{lead.message}"</p>}
      <div className="mt-2 flex flex-wrap gap-1 text-[9px] font-mono uppercase tracking-widest text-muted-foreground">
        <span className="bg-muted px-1.5 py-0.5">{lead.serviceLine}</span>
        <span className="bg-muted px-1.5 py-0.5">{lead.branch}</span>
        {lead.consent.popia && <span className="bg-muted px-1.5 py-0.5 text-accent">POPIA ✓</span>}
      </div>
      {next && (
        <button
          onClick={() => moveLead(lead.id, next.id)}
          className="mt-3 flex w-full items-center justify-center gap-1 border border-input py-1 text-[10px] font-bold uppercase tracking-widest hover:bg-foreground hover:text-background"
        >
          → {next.label} <ArrowRight className="size-3" />
        </button>
      )}
    </div>
  );
}

function LeadsPage() {
  const { leads, clearAll } = useLeadSpine();
  const bySource = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const l of leads) counts[l.source] = (counts[l.source] ?? 0) + 1;
    return counts;
  }, [leads]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="mono-eyebrow">Internal · Lead spine</span>
          <h1 className="mt-2 font-display text-4xl italic">One funnel, every capture.</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Every capture point in the prototype — hero search, property enquiries, seller flow, buyer wizard,
            landlord & scheme intake, attorney connect, chatbot, and booking — writes to this single spine.
            In production this exports to Primo's existing CRM; it is not a rival CRM.
          </p>
        </div>
        <button
          onClick={() => confirm("Clear all local leads?") && clearAll()}
          className="flex items-center gap-2 border border-input px-3 py-2 text-xs font-semibold hover:bg-destructive hover:text-destructive-foreground"
        >
          <Trash2 className="size-3.5" /> Reset demo
        </button>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Total leads" value={leads.length} />
        <Stat label="POPIA consented" value={leads.filter((l) => l.consent.popia).length} />
        <Stat label="Marketing opt-in" value={leads.filter((l) => l.consent.marketing).length} />
        <Stat label="Ballito" value={leads.filter((l) => l.branch === "ballito").length} />
        <Stat label="Menlo Park" value={leads.filter((l) => l.branch === "menlo-park").length} />
        <Stat label="Pretoria CBD" value={leads.filter((l) => l.branch === "pretoria-cbd").length} />
      </div>

      <div className="mt-4 flex flex-wrap gap-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        {Object.entries(bySource).map(([s, c]) => (
          <span key={s} className="bg-muted px-2 py-1">{sourceLabels[s] ?? s}: <span className="text-foreground">{c}</span></span>
        ))}
      </div>

      <div className="mt-8 grid gap-4 overflow-x-auto lg:grid-cols-6">
        {stages.map((s) => {
          const list = leads.filter((l) => l.stage === s.id);
          return (
            <div key={s.id} className="min-w-[220px]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest">{s.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{list.length}</span>
              </div>
              <div className="min-h-[100px] space-y-2 bg-muted/50 p-2">
                {list.map((l) => (
                  <LeadCard key={l.id} lead={l} />
                ))}
                {list.length === 0 && (
                  <p className="py-8 text-center text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Empty</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface p-3 ring-1 ring-border">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-2xl italic text-accent">{value}</div>
    </div>
  );
}
