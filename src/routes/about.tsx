import { createFileRoute, Link } from "@tanstack/react-router";
import { agents, branches } from "@/lib/mock-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Primo Properties — Est. 2006" },
      { name: "description", content: "Primo Negotium Holdings — a multi-disciplinary property firm across Pretoria and the Dolphin Coast." },
      { property: "og:title", content: "About Primo Properties" },
      { property: "og:description", content: "Established in 2006. Three branches. One integrated property practice." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <span className="mono-eyebrow">About</span>
      <h1 className="mt-3 font-display text-5xl italic md:text-6xl">
        Established 2006. Independent to the core.
      </h1>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
        Primo Negotium Holdings (Pty) Ltd, trading as Primo Properties, is a multi-disciplinary property firm.
        Founded by David Avery, expanded to Ballito in 2020, and privately held by its directors alongside an
        outside shareholder represented by chartered accountants.
      </p>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <span className="mono-eyebrow">Our mission</span>
          <p className="mt-3 leading-relaxed text-foreground/85">
            To provide superior, personalised property services backed by modern systems — a firm that acts in
            its clients' interest, first and last.
          </p>
        </div>
        <div>
          <span className="mono-eyebrow">Our vision</span>
          <p className="mt-3 leading-relaxed text-foreground/85">
            To be the preferred provider of property-related services in the corridors we serve, with a
            reputation for technical credibility, not marketing gloss.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <span className="mono-eyebrow">Leadership</span>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {agents.map((a) => (
            <Link to="/team" key={a.id} className="bg-surface p-6 ring-1 ring-border hover:ring-accent">
              <div className="grid size-14 place-items-center rounded-full bg-foreground font-mono text-lg font-bold text-background">
                {a.initials}
              </div>
              <div className="mt-4 font-semibold">{a.name}</div>
              <div className="text-xs text-muted-foreground">{a.title} · {branches[a.branch].name}</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-16 border-t border-border pt-12">
        <span className="mono-eyebrow">Regulatory</span>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Primo Properties is registered with the Property Practitioners Regulatory Authority (PPRA) under
          the Property Practitioners Act, 2019. All lead capture is POPIA compliant. Transactions follow FICA.
        </p>
      </div>
    </div>
  );
}
