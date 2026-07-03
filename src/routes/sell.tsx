import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LeadForm } from "@/components/site/LeadForm";
import { formatZAR } from "@/lib/mock-data";
import { Home, Building2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell Your Property — Primo Properties" },
      { name: "description", content: "Get a professional valuation from Primo Properties, or hand your rental portfolio to us to manage." },
      { property: "og:title", content: "Sell with Primo Properties" },
      { property: "og:description", content: "Instant estimate, professional valuation, or full property management." },
    ],
  }),
  component: SellPage,
});

function SellPage() {
  const [path, setPath] = useState<"sell" | "manage" | null>(null);
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ address: "", type: "house", size: 250, beds: 3, condition: "good" });

  // Very rough algorithmic estimate — indicative only.
  const est = Math.round(
    data.size * 22000 * (data.condition === "excellent" ? 1.15 : data.condition === "good" ? 1 : 0.85) * (data.beds >= 4 ? 1.1 : 1),
  );

  if (!path) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16">
        <span className="mono-eyebrow">Owners & investors</span>
        <h1 className="mt-3 font-display text-5xl italic">Sell it, or hand it to Primo.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Two parallel paths for owners. List for sale with our broking team, or place your property under
          Primo's full-service management for recurring rental income.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <button
            onClick={() => setPath("sell")}
            className="group flex flex-col items-start bg-surface p-10 text-left ring-1 ring-border transition-shadow hover:shadow-xl"
          >
            <Home className="size-8 text-accent" />
            <h2 className="mt-6 text-2xl font-bold group-hover:text-accent">List to sell</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Get a free professional valuation and marketing plan. Syndicated to Property24 and Private Property.
            </p>
            <span className="mt-8 flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-widest">
              Start valuation <ArrowRight className="size-3 text-accent" />
            </span>
          </button>
          <button
            onClick={() => setPath("manage")}
            className="group flex flex-col items-start bg-foreground p-10 text-left text-background transition-shadow hover:shadow-xl"
          >
            <Building2 className="size-8 text-accent" />
            <h2 className="mt-6 text-2xl font-bold group-hover:text-accent">Hand it to Primo to manage</h2>
            <p className="mt-2 text-sm text-background/70">
              Recurring rental income with tenant vetting, collections, maintenance and utilities handled.
            </p>
            <span className="mt-8 flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-widest text-accent">
              Landlord intake <ArrowRight className="size-3" />
            </span>
          </button>
        </div>
      </div>
    );
  }

  if (path === "manage") {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <button onClick={() => setPath(null)} className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">← back</button>
        <span className="mono-eyebrow">Landlord intake</span>
        <h1 className="mt-3 font-display text-4xl italic">Let Primo run your rental.</h1>
        <p className="mt-4 text-muted-foreground">
          Give us the essentials and a Primo portfolio manager will call to structure your mandate.
        </p>
        <div className="mt-8">
          <LeadForm
            source="sell-flow"
            serviceLine="management"
            branch="menlo-park"
            title="Property management enquiry"
            submitLabel="Request landlord consultation"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <button onClick={() => { setPath(null); setStep(1); }} className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">← back</button>
      <div className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <span className={step >= 1 ? "text-accent" : ""}>01 Property</span>
        <span>/</span>
        <span className={step >= 2 ? "text-accent" : ""}>02 Estimate</span>
        <span>/</span>
        <span className={step >= 3 ? "text-accent" : ""}>03 Book valuation</span>
      </div>

      {step === 1 && (
        <div className="bg-surface p-8 ring-1 ring-border">
          <span className="mono-eyebrow">Step 01</span>
          <h1 className="mt-2 font-display text-3xl italic">What's your property worth?</h1>
          <div className="mt-6 space-y-4">
            <label className="block text-xs">
              <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Address</span>
              <input value={data.address} onChange={(e) => setData({ ...data, address: e.target.value })} placeholder="Street, suburb, city" className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
            </label>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Type</span>
                <select value={data.type} onChange={(e) => setData({ ...data, type: e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none">
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="commercial">Commercial</option>
                </select>
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Size (m²)</span>
                <input type="number" value={data.size} onChange={(e) => setData({ ...data, size: +e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none" />
              </label>
              <label className="text-xs">
                <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Beds</span>
                <input type="number" value={data.beds} onChange={(e) => setData({ ...data, beds: +e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none" />
              </label>
            </div>
            <label className="block text-xs">
              <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Condition</span>
              <select value={data.condition} onChange={(e) => setData({ ...data, condition: e.target.value })} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none">
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Needs work</option>
              </select>
            </label>
          </div>
          <button disabled={!data.address} onClick={() => setStep(2)} className="mt-8 w-full bg-foreground px-6 py-3 text-sm font-semibold text-background disabled:opacity-40 hover:bg-accent hover:text-accent-foreground">
            Get indicative estimate
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="bg-foreground p-8 text-background">
          <span className="mono-eyebrow !text-accent">Step 02 · Indicative</span>
          <h2 className="mt-2 font-display text-2xl italic">Estimated market value</h2>
          <div className="mt-4 font-display text-6xl italic text-accent">{formatZAR(est)}</div>
          <p className="mt-4 text-sm text-background/70">
            This is an algorithmic range only. A Primo valuer will inspect and produce a written valuation.
          </p>
          <button onClick={() => setStep(3)} className="mt-6 w-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground">
            Book my professional valuation
          </button>
        </div>
      )}

      {step === 3 && (
        <LeadForm
          source="sell-flow"
          serviceLine="sales"
          branch="menlo-park"
          title="Book your valuation"
          description={`Property: ${data.address || "—"} · Indicative estimate ${formatZAR(est)}`}
          defaultMessage={`Please arrange a professional valuation for ${data.address}. Indicative estimate: ${formatZAR(est)}.`}
          submitLabel="Confirm booking request"
        />
      )}
    </div>
  );
}
