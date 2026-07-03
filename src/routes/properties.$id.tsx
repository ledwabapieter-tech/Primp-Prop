import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { properties, agents, formatZAR } from "@/lib/mock-data";
import { PropertyImage } from "@/components/site/PropertyCard";
import { LeadForm } from "@/components/site/LeadForm";
import { Bed, Bath, Car, Ruler, MapPin, Phone, Mail, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const property = properties.find((p) => p.id === params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.property.title} — Primo Properties` },
            { name: "description", content: loaderData.property.description },
            { property: "og:title", content: loaderData.property.title },
            { property: "og:description", content: loaderData.property.description },
          ],
        }
      : { meta: [{ title: "Property — Primo" }] },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <span className="mono-eyebrow">Not found</span>
      <h1 className="mt-3 font-display text-4xl italic">Listing not available.</h1>
      <Link to="/properties" className="mt-6 inline-block bg-foreground px-5 py-2.5 text-sm font-semibold text-background">
        View all properties
      </Link>
    </div>
  ),
  component: PropertyDetail,
});

function BondCalculator({ price }: { price: number }) {
  const [purchase, setPurchase] = useState(price);
  const [deposit, setDeposit] = useState(Math.round(price * 0.1));
  const [rate, setRate] = useState(11.75);
  const [years, setYears] = useState(20);
  const monthly = useMemo(() => {
    const principal = purchase - deposit;
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return principal / n;
    return (principal * r) / (1 - Math.pow(1 + r, -n));
  }, [purchase, deposit, rate, years]);
  return (
    <div className="bg-surface p-6 ring-1 ring-border">
      <span className="mono-eyebrow">Bond calculator</span>
      <h3 className="mt-2 text-lg font-semibold">Estimate your monthly repayment</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="text-xs">
          <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Purchase</span>
          <input type="number" value={purchase} onChange={(e) => setPurchase(+e.target.value)} className="w-full border-b border-input bg-transparent py-1 text-sm outline-none" />
        </label>
        <label className="text-xs">
          <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Deposit</span>
          <input type="number" value={deposit} onChange={(e) => setDeposit(+e.target.value)} className="w-full border-b border-input bg-transparent py-1 text-sm outline-none" />
        </label>
        <label className="text-xs">
          <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Rate %</span>
          <input type="number" step="0.25" value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full border-b border-input bg-transparent py-1 text-sm outline-none" />
        </label>
        <label className="text-xs">
          <span className="mb-1 block font-bold uppercase tracking-widest text-muted-foreground">Term (yrs)</span>
          <input type="number" value={years} onChange={(e) => setYears(+e.target.value)} className="w-full border-b border-input bg-transparent py-1 text-sm outline-none" />
        </label>
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <span className="mono-eyebrow">Estimated monthly</span>
        <div className="font-display text-3xl italic">{formatZAR(Math.round(monthly))}</div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Indicative only. Not a credit offer. Final repayment depends on your bank assessment and prevailing prime rate.
        </p>
      </div>
    </div>
  );
}

function PropertyDetail() {
  const { property } = Route.useLoaderData();
  const agent = agents.find((a) => a.id === property.agentId)!;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link to="/properties" className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3" /> All listings
      </Link>

      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <PropertyImage property={property} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square" style={{ background: property.gradient, filter: `hue-rotate(${i * 30}deg) brightness(${0.9 + i * 0.05})` }} />
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            {property.badges.map((b: string) => (
              <span key={b} className="bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-accent-foreground">
                {b}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" /> {property.location}
          </div>
          <h1 className="mt-3 font-display text-4xl italic md:text-5xl">{property.title}</h1>
          <div className="mt-4 font-mono text-3xl text-accent">
            {property.status === "to-rent" ? `${formatZAR(property.priceZAR)} / month` : formatZAR(property.priceZAR)}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-6 md:grid-cols-4">
            <div className="flex items-center gap-3"><Bed className="size-5 text-accent" /><div><div className="text-xs text-muted-foreground">Bedrooms</div><div className="font-semibold">{property.bedrooms}</div></div></div>
            <div className="flex items-center gap-3"><Bath className="size-5 text-accent" /><div><div className="text-xs text-muted-foreground">Bathrooms</div><div className="font-semibold">{property.bathrooms}</div></div></div>
            <div className="flex items-center gap-3"><Car className="size-5 text-accent" /><div><div className="text-xs text-muted-foreground">Garages</div><div className="font-semibold">{property.garages}</div></div></div>
            <div className="flex items-center gap-3"><Ruler className="size-5 text-accent" /><div><div className="text-xs text-muted-foreground">Size</div><div className="font-semibold">{property.sizeM2} m²</div></div></div>
          </div>

          <div className="mt-8">
            <span className="mono-eyebrow">About this property</span>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85">{property.description}</p>
          </div>

          <div className="mt-8">
            <span className="mono-eyebrow">Features</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {property.features.map((f: string) => (
                <span key={f} className="border border-input px-3 py-1.5 text-xs">{f}</span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <BondCalculator price={property.priceZAR} />
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="bg-surface p-6 ring-1 ring-border">
            <span className="mono-eyebrow">Your Primo agent</span>
            <div className="mt-3 flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-full bg-foreground font-mono text-sm font-bold text-background">
                {agent.initials}
              </div>
              <div>
                <div className="font-semibold">{agent.name}</div>
                <div className="text-xs text-muted-foreground">{agent.title}</div>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <a href={`tel:${agent.phone}`} className="flex items-center gap-2 text-foreground hover:text-accent"><Phone className="size-4" /> {agent.phone}</a>
              <a href={`mailto:${agent.email}`} className="flex items-center gap-2 text-foreground hover:text-accent"><Mail className="size-4" /> {agent.email}</a>
            </div>
          </div>

          <LeadForm
            source="property-enquiry"
            serviceLine={property.status === "to-rent" ? "leasing" : "sales"}
            branch={property.branch}
            title={`Enquire about ${property.title}`}
            defaultMessage={`I'm interested in ${property.title} (ref ${property.id}).`}
            submitLabel="Send enquiry"
          />

          <Link
            to="/book"
            className="block bg-foreground p-6 text-center text-background transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest">Prefer a slot?</span>
            <div className="mt-2 font-display text-2xl italic">Book a viewing →</div>
          </Link>
        </aside>
      </div>
    </div>
  );
}
