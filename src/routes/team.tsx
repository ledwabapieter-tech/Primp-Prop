import { createFileRoute } from "@tanstack/react-router";
import { agents, branches, type Branch } from "@/lib/mock-data";
import { Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team, by Branch — Primo Properties" },
      { name: "description", content: "Meet the Primo Properties team across Pretoria (Menlo Park & CBD) and Ballito on the Dolphin Coast." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <span className="mono-eyebrow">Team</span>
      <h1 className="mt-3 font-display text-5xl italic">Meet Primo, by branch.</h1>

      {(Object.keys(branches) as Branch[]).map((b) => {
        const list = agents.filter((a) => a.branch === b);
        return (
          <section key={b} className="mt-16 border-t border-border pt-8">
            <span className="mono-eyebrow">{branches[b].name}</span>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {list.length === 0 && (
                <div className="col-span-3 text-sm text-muted-foreground">
                  Additional staff at this branch — reach the team on {branches[b].phone}.
                </div>
              )}
              {list.map((a) => (
                <div key={a.id} className="bg-surface p-6 ring-1 ring-border">
                  <div className="grid size-16 place-items-center rounded-full bg-foreground font-mono text-xl font-bold text-background">
                    {a.initials}
                  </div>
                  <div className="mt-4 font-semibold">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.title}</div>
                  <div className="mt-4 space-y-1.5 text-sm">
                    <a href={`tel:${a.phone}`} className="flex items-center gap-2 hover:text-accent"><Phone className="size-3.5" /> {a.phone}</a>
                    <a href={`mailto:${a.email}`} className="flex items-center gap-2 hover:text-accent"><Mail className="size-3.5" /> {a.email}</a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
