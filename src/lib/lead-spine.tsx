// The Lead Spine — a single unified in-memory store for every lead capture
// point in the prototype. In Phase 2 this becomes an export/adapter into
// Primo's existing CRM stack, not a rival CRM.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type LeadSource =
  | "hero-search"
  | "property-enquiry"
  | "book-viewing"
  | "sell-flow"
  | "buy-wizard"
  | "manage-enquiry"
  | "scheme-enquiry"
  | "attorney-connect"
  | "book-appointment"
  | "chatbot"
  | "alerts-signup";

export type ServiceLine =
  | "sales"
  | "leasing"
  | "management"
  | "community-scheme"
  | "utility"
  | "conveyancing";

export type LeadStage = "new" | "contacted" | "qualified" | "booked" | "won" | "lost";

export interface Lead {
  id: string;
  createdAt: string;
  source: LeadSource;
  serviceLine: ServiceLine;
  branch: "menlo-park" | "pretoria-cbd" | "ballito";
  stage: LeadStage;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  meta?: Record<string, string | number | boolean | undefined>;
  consent: {
    popia: boolean;
    marketing: boolean;
    capturedAt: string;
  };
}

interface LeadSpineCtx {
  leads: Lead[];
  addLead: (l: Omit<Lead, "id" | "createdAt" | "stage"> & { stage?: LeadStage }) => Lead;
  moveLead: (id: string, stage: LeadStage) => void;
  clearAll: () => void;
}

const Ctx = createContext<LeadSpineCtx | null>(null);

const KEY = "primo.leads.v1";

function seed(): Lead[] {
  const now = Date.now();
  return [
    {
      id: "seed-1",
      createdAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
      source: "hero-search",
      serviceLine: "sales",
      branch: "ballito",
      stage: "new",
      name: "Anna Meintjies",
      email: "anna.m@example.co.za",
      phone: "+27 82 555 0102",
      message: "3-bed under R4m in Ballito",
      consent: { popia: true, marketing: false, capturedAt: new Date().toISOString() },
    },
    {
      id: "seed-2",
      createdAt: new Date(now - 1000 * 60 * 60 * 42).toISOString(),
      source: "manage-enquiry",
      serviceLine: "management",
      branch: "menlo-park",
      stage: "contacted",
      name: "Kagiso Motaung",
      email: "kagiso@example.co.za",
      phone: "+27 71 555 0187",
      message: "6-unit portfolio, wants full-service management",
      consent: { popia: true, marketing: true, capturedAt: new Date().toISOString() },
    },
    {
      id: "seed-3",
      createdAt: new Date(now - 1000 * 60 * 60 * 65).toISOString(),
      source: "scheme-enquiry",
      serviceLine: "community-scheme",
      branch: "pretoria-cbd",
      stage: "qualified",
      name: "Loftus BC Trustees",
      email: "trustees@loftus.example",
      message: "Body corporate handover — 84 sectional units",
      consent: { popia: true, marketing: false, capturedAt: new Date().toISOString() },
    },
    {
      id: "seed-4",
      createdAt: new Date(now - 1000 * 60 * 60 * 90).toISOString(),
      source: "attorney-connect",
      serviceLine: "conveyancing",
      branch: "ballito",
      stage: "booked",
      name: "The Naidoo Trust",
      email: "trust@naidoo.example",
      message: "Transfer estimate on R8.4m Simbithi property",
      consent: { popia: true, marketing: false, capturedAt: new Date().toISOString() },
    },
    {
      id: "seed-5",
      createdAt: new Date(now - 1000 * 60 * 60 * 200).toISOString(),
      source: "chatbot",
      serviceLine: "sales",
      branch: "menlo-park",
      stage: "won",
      name: "Fahmida Cassim",
      email: "fahmida@example.co.za",
      message: "Waterkloof buyer — offer accepted",
      consent: { popia: true, marketing: true, capturedAt: new Date().toISOString() },
    },
  ];
}

export function LeadSpineProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        setLeads(JSON.parse(raw));
      } else {
        const s = seed();
        setLeads(s);
        window.localStorage.setItem(KEY, JSON.stringify(s));
      }
    } catch {
      setLeads(seed());
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || leads.length === 0) return;
    window.localStorage.setItem(KEY, JSON.stringify(leads));
  }, [leads]);

  const addLead = useCallback<LeadSpineCtx["addLead"]>((l) => {
    const lead: Lead = {
      id: "lead-" + Math.random().toString(36).slice(2, 10),
      createdAt: new Date().toISOString(),
      stage: l.stage ?? "new",
      ...l,
    };
    setLeads((prev) => [lead, ...prev]);
    return lead;
  }, []);

  const moveLead = useCallback((id: string, stage: LeadStage) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage } : l)));
  }, []);

  const clearAll = useCallback(() => {
    setLeads([]);
    if (typeof window !== "undefined") window.localStorage.removeItem(KEY);
  }, []);

  const value = useMemo(() => ({ leads, addLead, moveLead, clearAll }), [leads, addLead, moveLead, clearAll]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLeadSpine() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLeadSpine must be used inside LeadSpineProvider");
  return v;
}
