import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { branches } from "@/lib/mock-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-foreground px-6 py-16 text-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo className="[&_.bg-foreground]:bg-background [&_.text-accent]:text-accent" />
            <p className="mt-6 max-w-sm text-sm text-background/60">
              Primo Negotium Holdings (Pty) Ltd t/a Primo Properties. A multi-disciplinary property firm
              registered with the Property Practitioners Regulatory Authority (PPRA).
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["PPRA", "POPIA", "FICA", "Property24", "Private Property"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-background/15 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-background/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-accent">Services</h4>
            <ul className="space-y-3 text-sm text-background/80">
              <li><Link to="/manage" className="hover:text-accent">Property Management</Link></li>
              <li><Link to="/schemes" className="hover:text-accent">Community Schemes</Link></li>
              <li><Link to="/properties" className="hover:text-accent">Sales & Leasing</Link></li>
              <li><Link to="/utility" className="hover:text-accent">Utility Management</Link></li>
              <li><Link to="/connect-attorney" className="hover:text-accent">Attorney Connect</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-accent">Branches</h4>
            <ul className="space-y-4 text-sm text-background/70">
              {Object.values(branches).map((b) => (
                <li key={b.name}>
                  <div className="font-semibold text-background">{b.name}</div>
                  <div className="text-xs">{b.phone}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-background/10 pt-6 text-[10px] font-medium uppercase tracking-widest text-background/40 md:flex-row">
          <span>© {new Date().getFullYear()} Primo Properties. All rights reserved.</span>
          <div className="flex gap-6">
            <span>Privacy · POPIA</span>
            <span>PAIA Manual</span>
            <span>FICA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
