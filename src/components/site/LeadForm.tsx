import { useState, type FormEvent, type ReactNode } from "react";
import { useLeadSpine, type Lead, type LeadSource, type ServiceLine } from "@/lib/lead-spine";
import { toast } from "sonner";

interface Props {
  source: LeadSource;
  serviceLine: ServiceLine;
  branch: Lead["branch"];
  title: string;
  description?: string;
  extraFields?: ReactNode;
  submitLabel?: string;
  onCaptured?: (lead: Lead) => void;
  compact?: boolean;
  defaultMessage?: string;
}

export function LeadForm({
  source,
  serviceLine,
  branch,
  title,
  description,
  extraFields,
  submitLabel = "Submit enquiry",
  onCaptured,
  compact,
  defaultMessage,
}: Props) {
  const { addLead } = useLeadSpine();
  const [popia, setPopia] = useState(false);
  const [done, setDone] = useState<Lead | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!popia) {
      toast.error("Please confirm POPIA consent to continue.");
      return;
    }
    const fd = new FormData(e.currentTarget);
    const meta: Record<string, string> = {};
    fd.forEach((v, k) => {
      if (!["name", "email", "phone", "message", "marketing", "popia"].includes(k)) {
        meta[k] = String(v);
      }
    });
    const lead = addLead({
      source,
      serviceLine,
      branch,
      name: String(fd.get("name") || "Guest"),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || defaultMessage || ""),
      meta,
      consent: {
        popia: true,
        marketing: fd.get("marketing") === "on",
        capturedAt: new Date().toISOString(),
      },
    });
    setDone(lead);
    toast.success("Enquiry captured — routed to " + branch.replace("-", " ") + " branch.");
    onCaptured?.(lead);
  }

  if (done) {
    return (
      <div className="bg-surface p-8 ring-1 ring-border">
        <span className="mono-eyebrow">Lead captured</span>
        <h3 className="mt-3 font-display text-2xl italic">Thank you, {done.name}.</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Reference <span className="font-mono text-foreground">{done.id}</span>. Your enquiry has been added to
          the Primo lead spine and routed to the {done.branch.replace("-", " ")} branch. A team member will be
          in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={"bg-surface p-6 ring-1 ring-border " + (compact ? "" : "md:p-8")}>
      <span className="mono-eyebrow">Enquiry</span>
      <h3 className="mt-2 text-xl font-semibold">{title}</h3>
      {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Name</span>
          <input required name="name" className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email</span>
          <input required type="email" name="email" className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Phone</span>
          <input name="phone" className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
        </label>
        <div />
        {extraFields}
        <label className="block md:col-span-2">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Message</span>
          <textarea name="message" rows={3} defaultValue={defaultMessage} className="w-full border-b border-input bg-transparent py-2 text-sm outline-none focus:border-accent" />
        </label>
      </div>
      <div className="mt-6 space-y-2 text-xs text-muted-foreground">
        <label className="flex items-start gap-2">
          <input required type="checkbox" checked={popia} onChange={(e) => setPopia(e.target.checked)} className="mt-0.5 accent-accent" />
          <span>
            I consent to Primo Properties storing and processing my details for this enquiry under the Protection
            of Personal Information Act (POPIA). Purpose: response to my enquiry. I may opt out at any time.
          </span>
        </label>
        <label className="flex items-start gap-2">
          <input type="checkbox" name="marketing" className="mt-0.5 accent-accent" />
          <span>Optional: send me matched property alerts and Primo updates.</span>
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        {submitLabel}
      </button>
    </form>
  );
}
