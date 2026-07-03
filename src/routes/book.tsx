import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { branches } from "@/lib/mock-data";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Primo Properties" },
      { name: "description", content: "Book a viewing, a valuation, or a landlord consultation — branch-aware across Pretoria and Ballito." },
    ],
  }),
  component: BookPage,
});

type Type = "viewing" | "valuation" | "landlord";

function generateSlots() {
  const days = 7;
  const times = ["09:00", "10:30", "12:00", "14:00", "15:30"];
  const out: { date: string; label: string; times: string[] }[] = [];
  for (let i = 1; i <= days; i++) {
    const d = new Date(Date.now() + i * 86400000);
    out.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" }),
      times,
    });
  }
  return out;
}

function BookPage() {
  const [type, setType] = useState<Type>("viewing");
  const [branch, setBranch] = useState<keyof typeof branches>("menlo-park");
  const [slot, setSlot] = useState<{ date: string; time: string } | null>(null);
  const days = generateSlots();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <span className="mono-eyebrow">Booking</span>
      <h1 className="mt-3 font-display text-5xl italic">Book an appointment.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Branch-aware. Whether you need a property viewing, a home valuation, or a landlord consultation,
        pick a slot below and Primo will confirm within the hour.
      </p>

      <div className="mt-10 space-y-8">
        <div>
          <span className="mono-eyebrow">Appointment type</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["viewing", "valuation", "landlord"] as Type[]).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={
                  "px-4 py-2 text-sm font-semibold capitalize transition-colors " +
                  (type === t ? "bg-foreground text-background" : "border border-input hover:bg-muted")
                }
              >
                {t === "landlord" ? "Landlord consultation" : t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mono-eyebrow">Branch</span>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {(Object.entries(branches) as [keyof typeof branches, (typeof branches)[keyof typeof branches]][]).map(([k, b]) => (
              <button
                key={k}
                onClick={() => setBranch(k)}
                className={
                  "p-4 text-left ring-1 transition-colors " +
                  (branch === k ? "bg-foreground text-background ring-foreground" : "bg-surface ring-border hover:ring-accent")
                }
              >
                <div className="text-sm font-semibold">{b.name}</div>
                <div className={"mt-1 text-xs " + (branch === k ? "text-background/70" : "text-muted-foreground")}>{b.phone}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mono-eyebrow">Available slots</span>
          <div className="mt-3 overflow-x-auto">
            <div className="grid min-w-[700px] grid-cols-7 gap-2">
              {days.map((d) => (
                <div key={d.date} className="bg-surface p-3 ring-1 ring-border">
                  <div className="mb-3 text-xs font-bold uppercase tracking-widest">{d.label}</div>
                  <div className="space-y-1">
                    {d.times.map((t) => {
                      const active = slot?.date === d.date && slot?.time === t;
                      return (
                        <button
                          key={t}
                          onClick={() => setSlot({ date: d.date, time: t })}
                          className={
                            "block w-full px-2 py-1.5 text-xs font-mono transition-colors " +
                            (active ? "bg-accent text-accent-foreground" : "hover:bg-muted")
                          }
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {slot && (
          <div className="border-t border-border pt-8">
            <LeadForm
              source="book-appointment"
              serviceLine={type === "landlord" ? "management" : type === "valuation" ? "sales" : "sales"}
              branch={branch}
              title="Confirm your booking"
              description={`${type === "landlord" ? "Landlord consultation" : type.charAt(0).toUpperCase() + type.slice(1)} at ${branches[branch].name} · ${slot.date} at ${slot.time}`}
              defaultMessage={`Please confirm my ${type} on ${slot.date} at ${slot.time}.`}
              submitLabel={`Confirm ${type} · ${slot.date} · ${slot.time}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
