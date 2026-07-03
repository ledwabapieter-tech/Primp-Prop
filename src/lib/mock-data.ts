// Mock data shaped to mirror a production property feed (webbox-style).
// Data contract kept intentionally close to what a real webbox/Property24
// export would provide so the prototype's UI code doesn't need to change
// in Phase 2.

export type ListingStatus = "for-sale" | "to-rent" | "development" | "sold";
export type PropertyType = "house" | "apartment" | "townhouse" | "commercial" | "vacant-land";
export type Branch = "menlo-park" | "pretoria-cbd" | "ballito";

export interface Property {
  id: string;
  title: string;
  location: string;
  suburb: string;
  branch: Branch;
  status: ListingStatus;
  priceZAR: number;
  bedrooms: number;
  bathrooms: number;
  garages: number;
  sizeM2: number;
  propertyType: PropertyType;
  agentId: string;
  badges: string[];
  description: string;
  features: string[];
  gradient: string; // visual placeholder
}

export const properties: Property[] = [
  {
    id: "p-001",
    title: "Zimbali Shoreline Villa",
    location: "Zimbali Coastal Estate, Ballito",
    suburb: "Zimbali",
    branch: "ballito",
    status: "for-sale",
    priceZAR: 12500000,
    bedrooms: 5,
    bathrooms: 5,
    garages: 3,
    sizeM2: 620,
    propertyType: "house",
    agentId: "a-sherry",
    badges: ["No Transfer Duty", "Ocean View"],
    description:
      "A quietly monumental residence set into the dune forest, framing uninterrupted views of the Indian Ocean. Double-volume living, private plunge pool, staff quarters.",
    features: ["Private pool", "Sea view", "24/7 estate security", "Fibre", "Solar backup"],
    gradient: "linear-gradient(135deg, #0b3a4a 0%, #3BC8D1 60%, #f5d6a3 100%)",
  },
  {
    id: "p-002",
    title: "Simbithi Loft Apartment",
    location: "Simbithi Eco Estate, Ballito",
    suburb: "Simbithi",
    branch: "ballito",
    status: "for-sale",
    priceZAR: 4127000,
    bedrooms: 2,
    bathrooms: 2,
    garages: 1,
    sizeM2: 138,
    propertyType: "apartment",
    agentId: "a-pieter",
    badges: ["No Transfer Duty", "Reduced"],
    description:
      "A superb modern loft on the escarpment with treeline outlook. North-facing balcony, chef's kitchen, direct trail access.",
    features: ["Eco estate", "Golf access", "Fibre", "Backup power"],
    gradient: "linear-gradient(135deg, #14532d 0%, #86efac 60%, #ecfccb 100%)",
  },
  {
    id: "p-003",
    title: "Westbrook New Development",
    location: "Westbrook, Dolphin Coast",
    suburb: "Westbrook",
    branch: "ballito",
    status: "development",
    priceZAR: 2527125,
    bedrooms: 3,
    bathrooms: 1,
    garages: 1,
    sizeM2: 92,
    propertyType: "apartment",
    agentId: "a-sherry",
    badges: ["No Transfer Duty", "Launching"],
    description:
      "Turnkey homes in a new gated node, five minutes from the beach. First-time buyer friendly with generous transfer duty savings.",
    features: ["Gated", "Pet friendly", "Fibre"],
    gradient: "linear-gradient(135deg, #78350f 0%, #fbbf24 60%, #fef3c7 100%)",
  },
  {
    id: "p-004",
    title: "Menlo Park Family Home",
    location: "Menlo Park, Pretoria",
    suburb: "Menlo Park",
    branch: "menlo-park",
    status: "for-sale",
    priceZAR: 6200000,
    bedrooms: 4,
    bathrooms: 3,
    garages: 2,
    sizeM2: 480,
    propertyType: "house",
    agentId: "a-david",
    badges: ["Sole Mandate"],
    description:
      "A restored family estate on a quiet Menlo Park street. Full solar and borehole, established garden, teak floors throughout.",
    features: ["Solar", "Borehole", "Study", "Pool"],
    gradient: "linear-gradient(135deg, #422006 0%, #b45309 55%, #fde68a 100%)",
  },
  {
    id: "p-005",
    title: "Loftus Park Executive Apartment",
    location: "Loftus Park, Pretoria CBD",
    suburb: "Loftus Park",
    branch: "pretoria-cbd",
    status: "to-rent",
    priceZAR: 18500,
    bedrooms: 2,
    bathrooms: 2,
    garages: 1,
    sizeM2: 110,
    propertyType: "apartment",
    agentId: "a-pieter",
    badges: ["Managed by Primo"],
    description:
      "An executive letting in one of Pretoria's best mixed-use nodes. Concierge, gym, and coffee at the door.",
    features: ["Gym", "Concierge", "Rooftop", "Fibre"],
    gradient: "linear-gradient(135deg, #1e293b 0%, #64748b 55%, #cbd5e1 100%)",
  },
  {
    id: "p-006",
    title: "Waterkloof Contemporary",
    location: "Waterkloof, Pretoria",
    suburb: "Waterkloof",
    branch: "menlo-park",
    status: "for-sale",
    priceZAR: 9450000,
    bedrooms: 4,
    bathrooms: 4,
    garages: 3,
    sizeM2: 540,
    propertyType: "house",
    agentId: "a-david",
    badges: ["New Listing"],
    description:
      "Architect-designed contemporary residence in old Waterkloof. Full off-grid capable, cinema room, wine cellar.",
    features: ["Off-grid", "Cinema", "Wine cellar", "Pool"],
    gradient: "linear-gradient(135deg, #0f172a 0%, #334155 55%, #94a3b8 100%)",
  },
];

export interface Agent {
  id: string;
  name: string;
  title: string;
  branch: Branch;
  phone: string;
  email: string;
  initials: string;
}

export const agents: Agent[] = [
  {
    id: "a-david",
    name: "David Avery",
    title: "Chairman",
    branch: "menlo-park",
    phone: "+27 (0)12 362 8765",
    email: "david@primoprop.co.za",
    initials: "DA",
  },
  {
    id: "a-pieter",
    name: "Pieter van Heerden",
    title: "Director",
    branch: "menlo-park",
    phone: "+27 (0)12 362 8765",
    email: "pieter@primoprop.co.za",
    initials: "PH",
  },
  {
    id: "a-sherry",
    name: "Sherry Brown",
    title: "Director",
    branch: "ballito",
    phone: "+27 (0)83 227 3326",
    email: "sherry@primoprop.co.za",
    initials: "SB",
  },
];

export const branches: Record<Branch, { name: string; address: string; phone: string; email: string }> = {
  "menlo-park": {
    name: "Head Office — Menlo Park",
    address: "323 Lynnwood Road, Menlo Park, Pretoria, 0081",
    phone: "+27 (0)12 362 8765",
    email: "info@primoprop.co.za",
  },
  "pretoria-cbd": {
    name: "Pretoria CBD / City Centre",
    address: "Cosmos Building, 429 Pretorius Street, Pretoria",
    phone: "+27 (0)12 441 7080",
    email: "rentals4@primoprop.co.za",
  },
  ballito: {
    name: "Ballito — Dolphin Coast",
    address: "The Circle Business Park, Douglas Crowe Drive, Ballito",
    phone: "+27 (0)32 946 5931",
    email: "sharmaine@primoprop.co.za",
  },
};

export interface ConveyancingPartner {
  id: string;
  firm: string;
  city: string;
  focus: string;
}

export const conveyancingPanel: ConveyancingPartner[] = [
  { id: "c-01", firm: "Barnard Attorneys Inc.", city: "Pretoria", focus: "Residential transfer" },
  { id: "c-02", firm: "Cox Yeats", city: "Ballito", focus: "Coastal & sectional title" },
  { id: "c-03", firm: "VDT Attorneys", city: "Pretoria", focus: "Commercial & bond registration" },
];

export function formatZAR(v: number): string {
  return "R " + v.toLocaleString("en-ZA");
}

// SA transfer duty bands (illustrative, current at prototype build).
export function estimateTransferDuty(purchase: number): number {
  const b = [
    { upTo: 1210000, rate: 0, base: 0, over: 0 },
    { upTo: 1663800, rate: 0.03, base: 0, over: 1210000 },
    { upTo: 2329300, rate: 0.06, base: 13614, over: 1663800 },
    { upTo: 2994800, rate: 0.08, base: 53544, over: 2329300 },
    { upTo: 13310000, rate: 0.11, base: 106784, over: 2994800 },
    { upTo: Infinity, rate: 0.13, base: 1241456, over: 13310000 },
  ];
  const band = b.find((x) => purchase <= x.upTo)!;
  return Math.round(band.base + (purchase - band.over) * band.rate);
}
