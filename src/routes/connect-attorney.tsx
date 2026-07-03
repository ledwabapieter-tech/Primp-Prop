import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { conveyancingPanel, estimateTransferDuty, formatZAR } from "@/lib/mock-data";
import { LeadForm } from "@/components/site/LeadForm";
import { Scale } from "lucide-react";

export const Route = createFileRoute("/connect-attorney")({
  head: () => ({
    meta: [
      { title: "Connect With a Conveyancing Attorney — Primo Properties" },
      { name: "description", content: "Request an introduction to a vetted conveyancing attorney on Primo's panel and get an indicative transfer-cost estimate." },
      { property: "og:title", content: "Attorney Connect — Primo Properties" },
      { property: "og:description", content: "Vetted panel of conveyancing attorneys plus a transfer-cost estimator." },
    ],
  }),
  component: ConnectAttorneyPage,
});

function ConnectAttorneyPage() {
  const [price, setPrice] = useState(3000000);
  const duty = estimateTransferDuty(price);
  const bondReg = Math.round(price * 0.012);
  const transferFee = Math.round(price * 0.018 + 5000);
  const total = duty + bondReg + transferFee;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex items-center gap-3">
        <Scale className="size-5 text-accent" />
        <span className="mono-eyebrow">Attorney Connect · New capability</span>
      </div>
      <h1 className="mt-3 max-w-3xl font-display text-5xl italic">
        Get a transfer estimate — then meet a vetted conveyancer.
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        This is a Primo-managed panel of independent conveyancing attorneys. We introduce you; the attorney
        acts for you. No advice given here — indicative figures only, based on current SARS transfer-duty bands.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div>
          <div className="bg-foreground p-8 text-background">
            <span className="mono-eyebrow !text-accent">Transfer cost estimator</span>
            <label className="mt-6 block text-xs">
              <span className="mb-1 block font-bold uppercase tracking-widest text-background/60">Purchase price</span>
              <input
                type="range"
                min={500000}
                max={20000000}
                step={100000}
                value={price}
                onChange={(e) => setPrice(+e.target.value)}
                className="w-full accent-accent"
              />
              <div className="mt-2 font-display text-3xl italic text-accent">{formatZAR(price)}</div>
            </label>
            <div className="mt-6 space-y-3 border-t border-background/15 pt-6 text-sm">
              <div className="flex justify-between"><span className="text-background/70">Transfer duty (SARS)</span><span className="font-mono">{formatZAR(duty)}</span></div>
              <div className="flex justify-between"><span className="text-background/70">Conveyancer transfer fee</span><span className="font-mono">{formatZAR(transferFee)}</span></div>
              <div className="flex justify-between"><span className="text-background/70">Bond registration (est.)</span><span className="font-mono">{formatZAR(bondReg)}</span></div>
              <div className="mt-3 flex justify-between border-t border-background/15 pt-3 text-base font-bold">
                <span>Indicative total</span>
                <span className="text-accent">{formatZAR(total)}</span>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-background/50">
              Indicative only. Not a quote. The appointed attorney will issue a formal pro-forma.
            </p>
          </div>

          <div className="mt-8">
            <span className="mono-eyebrow">Panel</span>
            <div className="mt-3 divide-y divide-border bg-surface ring-1 ring-border">
              {conveyancingPanel.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 p-5">
                  <div>
                    <div className="font-semibold">{c.firm}</div>
                    <div className="text-xs text-muted-foreground">{c.city} · {c.focus}</div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">Panel member</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <LeadForm
          source="attorney-connect"
          serviceLine="conveyancing"
          branch="menlo-park"
          title="Request attorney introduction"
          description="A Primo referral coordinator will connect you with the best-fit panel firm."
          defaultMessage={`Please introduce me to a conveyancer. Purchase price ~ ${formatZAR(price)}. Indicative total costs ${formatZAR(total)}.`}
          submitLabel="Request introduction"
        />
      </div>
    </div>
  );
}
