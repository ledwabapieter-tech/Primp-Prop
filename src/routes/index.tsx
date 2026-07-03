import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2,
  Landmark,
  Home as HomeIcon,
  KeyRound,
  Zap,
  Scale,
  ArrowRight,
  Search,
  MapPin,
  Sparkles,
} from "lucide-react";
import { properties, branches } from "@/lib/mock-data";
import { PropertyCard, PropertyImage } from "@/components/site/PropertyCard";

export const Route = createFileRoute("/")({
  component: Home,
});

const serviceLines = [
  {
    to: "/schemes",
    icon: Landmark,
    n: "01",
    tag: "Institutional",
    title: "Community Scheme Administration",
    body: "Sectional Title & HOA management — trustee support, forensic financials, compliance.",
  },
  {
    to: "/manage",
    icon: Building2,
    n: "02",
    tag: "Portfolio",
    title: "Property Management",
    body: "End-to-end landlord services: tenant vetting, collections, proactive maintenance.",
  },
  {
    to: "/properties",
    icon: HomeIcon,
    n: "03",
    tag: "Sales",
    title: "Property Broking",
    body: "Residential and commercial sales across Gauteng and the Dolphin Coast.",
  },
  {
    to: "/properties?status=to-rent",
    icon: KeyRound,
    n: "04",
    tag: "Rental",
    title: "Residential Leasing",
    body: "POPIA-compliant tenant screening, lease admin, and automated collections.",
  },
  {
    to: "/utility",
    icon: Zap,
    n: "05",
    tag: "Governance",
    title: "Utility Management",
    body: "Metering, recovery audits, and municipality dispute resolution for schemes and landlords.",
  },
  {
    to: "/connect-attorney",
    icon: Scale,
    n: "06",
    tag: "Legal",
    title: "Attorney Connect",
    body: "Instant referral to our panel of vetted conveyancing attorneys with a transfer-cost estimate.",
  },
] as const;

function HeroSearch() {
  const [tab, setTab] = useState<"for-sale" | "to-rent" | "development" | "sold">("for-sale");
  const [location, setLocation] = useState("");
  const nav = useNavigate();
  return (
    <div className="bg-surface p-2 shadow-xl ring-1 ring-black/5">
      <div className="flex overflow-x-auto border-b border-border">
        {(
          [
            ["for-sale", "Buy"],
            ["to-rent", "Rent"],
            ["development", "Developments"],
            ["sold", "Sold"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={
              "px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors " +
              (tab === k ? "border-b-2 border-accent text-foreground" : "text-muted-foreground hover:text-foreground")
            }
          >
            {l}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          nav({ to: "/properties", search: { status: tab, q: location } });
        }}
        className="grid grid-cols-2 gap-3 p-3 md:grid-cols-[minmax(0,2fr)_1fr_1fr_auto]"
      >
        <label className="col-span-2 flex flex-col gap-1 md:col-span-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Location</span>
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-accent" />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ballito, Menlo Park, Simbithi…"
              className="w-full border-none bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground"
            />
          </div>
        </label>
        <label className="flex flex-col gap-1 border-l border-border pl-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Price</span>
          <select className="border-none bg-transparent text-sm font-medium outline-none">
            <option>Any price</option>
            <option>Up to R2m</option>
            <option>R2m – R5m</option>
            <option>R5m – R10m</option>
            <option>R10m+</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 border-l border-border pl-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Beds</span>
          <select className="border-none bg-transparent text-sm font-medium outline-none">
            <option>Any</option>
            <option>1+</option>
            <option>2+</option>
            <option>3+</option>
            <option>4+</option>
          </select>
        </label>
        <button
          type="submit"
          className="col-span-2 flex items-center justify-center gap-2 bg-foreground px-6 py-3 text-sm font-bold text-background transition-colors hover:bg-accent hover:text-accent-foreground md:col-span-1"
        >
          <Search className="size-4" />
          Search
        </button>
      </form>
    </div>
  );
}

function Home() {
  const featured = properties.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-12">
        <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-12">
          <div className="reveal-up lg:col-span-7">
            <span className="mono-eyebrow">Pretoria · Dolphin Coast · Est. 2006</span>
            <h1 className="mt-4 text-balance text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
              The handshake that <span className="serif-italic text-muted-foreground">manages</span> your assets — and sells you the next one.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              A multi-disciplinary property firm across Gauteng and KwaZulu-Natal. Property management,
              community scheme administration, sales, leasing and utilities — under one roof.
            </p>
            <div className="mt-8">
              <HeroSearch />
            </div>
          </div>
          <div className="reveal-up [animation-delay:150ms] lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl ring-1 ring-black/5">
              <PropertyImage property={properties[0]} className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">Featured · Dolphin Coast</span>
                <p className="mt-2 font-display text-3xl italic leading-tight">The Shoreline Collection</p>
                <Link
                  to="/properties/$id"
                  params={{ id: properties[0].id }}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
                >
                  View residence <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRANCH STRIP */}
      <div className="border-y border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap divide-x divide-border">
          {Object.entries(branches).map(([key, b], i) => (
            <div key={key} className="flex-1 min-w-[240px] px-6 py-5">
              <div className="mono-eyebrow !text-[10px]">Branch {String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1 text-sm font-semibold">{b.name}</div>
              <div className="text-xs text-muted-foreground">{b.phone}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <span className="mono-eyebrow">Featured</span>
              <h2 className="mt-2 font-display text-4xl italic md:text-5xl">Properties</h2>
            </div>
            <Link to="/properties" className="group hidden items-center gap-2 text-sm font-bold md:inline-flex">
              View all listings
              <span className="block h-px w-8 bg-foreground transition-all group-hover:w-12" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <span className="mono-eyebrow">Six service lines</span>
              <h2 className="mt-2 font-display text-4xl italic md:text-5xl">Integrated property infrastructure.</h2>
            </div>
            <p className="text-muted-foreground">
              Buyers already search Property24. What compounds value is the recurring layer — management,
              scheme administration, leasing, utilities. That's where Primo does its heaviest work.
            </p>
          </div>
          <div className="grid gap-px bg-border ring-1 ring-border md:grid-cols-2 lg:grid-cols-3">
            {serviceLines.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.title}
                  to={s.to}
                  className="group flex flex-col bg-surface p-8 transition-colors hover:bg-background"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{s.n} / {s.tag}</span>
                    <Icon className="size-5 text-accent" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold group-hover:text-accent">{s.title}</h3>
                  <p className="mb-8 text-sm text-muted-foreground">{s.body}</p>
                  <span className="mt-auto flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-widest">
                    Learn more <ArrowRight className="size-3 text-accent" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI STRIP */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="mono-eyebrow">Primo Assistant</span>
            <h2 className="mt-3 font-display text-4xl italic md:text-5xl">
              Ask the site anything.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Search listings conversationally, get a transfer-cost estimate, book a viewing or a landlord
              consultation — all with explicit POPIA consent, all routed into one lead spine.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Sparkles className="size-4 text-accent" /> Conversational property search</li>
              <li className="flex items-center gap-2"><Sparkles className="size-4 text-accent" /> Warm handoff to a Primo agent, branch-aware</li>
              <li className="flex items-center gap-2"><Sparkles className="size-4 text-accent" /> Never gives legal or financial advice — connects a human</li>
            </ul>
          </div>
          <div className="bg-foreground p-8 text-background">
            <span className="mono-eyebrow !text-accent">Try asking</span>
            <ul className="mt-4 space-y-3 font-display text-2xl italic leading-tight md:text-3xl">
              <li>"Show me 3-bed homes under R4m in Ballito."</li>
              <li>"I have six rental units — can Primo manage them?"</li>
              <li>"Connect me with a conveyancer."</li>
            </ul>
            <p className="mt-6 text-xs text-background/60">
              Click the assistant bubble bottom-right to open a live demo.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-t border-border bg-surface px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <span className="mono-eyebrow">Compliance & syndication</span>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            {["PPRA Registered", "POPIA Compliant", "FICA Certified", "Property24", "Private Property"].map((t) => (
              <div key={t} className="text-sm font-semibold uppercase tracking-widest text-foreground/70">
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
