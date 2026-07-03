import { Link } from "@tanstack/react-router";
import { formatZAR, type Property } from "@/lib/mock-data";
import { Bed, Bath, Car, MapPin } from "lucide-react";

export function PropertyImage({ property, className = "" }: { property: Property; className?: string }) {
  return (
    <div
      className={"relative overflow-hidden " + className}
      style={{ background: property.gradient }}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
      <div className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/85">
        {property.suburb}
      </div>
    </div>
  );
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      to="/properties/$id"
      params={{ id: property.id }}
      className="group block bg-surface ring-1 ring-border transition-shadow hover:shadow-xl"
    >
      <div className="relative">
        <PropertyImage property={property} className="aspect-[4/3] w-full" />
        {property.badges[0] && (
          <span className="absolute left-0 top-0 bg-accent px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-accent-foreground">
            {property.badges[0]}
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3" />
          {property.location}
        </div>
        <h3 className="mb-3 text-lg font-semibold group-hover:text-accent">{property.title}</h3>
        <div className="mb-4 font-display text-2xl italic">
          {property.status === "to-rent"
            ? `${formatZAR(property.priceZAR)} / mo`
            : formatZAR(property.priceZAR)}
        </div>
        <div className="flex gap-5 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Bed className="size-3.5" />
            {property.bedrooms} Bed
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="size-3.5" />
            {property.bathrooms} Bath
          </span>
          <span className="flex items-center gap-1.5">
            <Car className="size-3.5" />
            {property.garages} Gar
          </span>
        </div>
      </div>
    </Link>
  );
}
