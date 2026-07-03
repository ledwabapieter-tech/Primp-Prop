import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { properties, type ListingStatus } from "@/lib/mock-data";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Map, LayoutGrid, Bookmark } from "lucide-react";

const searchSchema = z.object({
  status: z.enum(["for-sale", "to-rent", "development", "sold"]).optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/properties")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Properties for Sale & to Rent — Primo Properties" },
      { name: "description", content: "Browse residential and commercial listings across Pretoria and the Dolphin Coast." },
      { property: "og:title", content: "Properties — Primo Properties" },
      { property: "og:description", content: "Residential and commercial listings in Pretoria and Ballito." },
    ],
  }),
  component: PropertiesPage,
});

const statusLabels: Record<ListingStatus, string> = {
  "for-sale": "For Sale",
  "to-rent": "To Rent",
  development: "Developments",
  sold: "Sold",
};

function PropertiesPage() {
  const search = Route.useSearch();
  const [status, setStatus] = useState<ListingStatus | "all">(search.status ?? "all");
  const [q, setQ] = useState(search.q ?? "");
  const [view, setView] = useState<"grid" | "map">("grid");
  const [saved, setSaved] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (q && !`${p.title} ${p.location} ${p.suburb}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [status, q]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <span className="mono-eyebrow">Listings</span>
        <h1 className="mt-2 font-display text-4xl italic md:text-5xl">Find your next property.</h1>
      </div>

      <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap gap-1">
          {(["all", "for-sale", "to-rent", "development", "sold"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={
                "px-3 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors " +
                (status === s ? "bg-foreground text-background" : "border border-input text-muted-foreground hover:text-foreground")
              }
            >
              {s === "all" ? "All" : statusLabels[s]}
            </button>
          ))}
        </div>
        <div className="flex flex-1 items-center gap-3 md:justify-end">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search area, suburb, or estate…"
            className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent md:max-w-xs"
          />
          <button
            onClick={() => setSaved((s) => !s)}
            className={"grid size-9 place-items-center border border-input " + (saved ? "bg-accent text-accent-foreground" : "")}
            aria-label="Save filter"
            title="Save this filter"
          >
            <Bookmark className="size-4" />
          </button>
          <div className="flex border border-input">
            <button
              onClick={() => setView("grid")}
              className={"grid size-9 place-items-center " + (view === "grid" ? "bg-foreground text-background" : "")}
              aria-label="Grid view"
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              onClick={() => setView("map")}
              className={"grid size-9 place-items-center " + (view === "map" ? "bg-foreground text-background" : "")}
              aria-label="Map view"
            >
              <Map className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
        <span>{filtered.length} listing{filtered.length === 1 ? "" : "s"}</span>
        <select className="border-b border-input bg-transparent py-1 text-sm outline-none">
          <option>Newest first</option>
          <option>Price: low to high</option>
          <option>Price: high to low</option>
        </select>
      </div>

      {view === "grid" ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full py-12 text-center text-muted-foreground">
              No matches. Try widening your filters.
            </p>
          )}
        </div>
      ) : (
        <div className="relative h-[500px] overflow-hidden bg-surface ring-1 ring-border">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.9 0.03 200) 0%, oklch(0.95 0.02 85) 100%)",
            }}
          />
          <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full opacity-30">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 45} x2="800" y2={i * 45} stroke="currentColor" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 45} y1="0" x2={i * 45} y2="500" stroke="currentColor" strokeWidth="0.5" />
            ))}
          </svg>
          {filtered.map((p, i) => (
            <Link
              key={p.id}
              to="/properties/$id"
              params={{ id: p.id }}
              className="absolute -translate-x-1/2 -translate-y-full"
              style={{ left: `${15 + ((i * 137) % 70)}%`, top: `${25 + ((i * 91) % 60)}%` }}
            >
              <div className="rounded-full bg-foreground px-3 py-1.5 font-mono text-xs font-bold text-background shadow-lg ring-2 ring-accent">
                R{(p.priceZAR / 1_000_000).toFixed(1)}m
              </div>
            </Link>
          ))}
          <div className="absolute bottom-4 left-4 rounded bg-background/90 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Prototype map — live map integration in Phase 2
          </div>
        </div>
      )}
    </div>
  );
}
