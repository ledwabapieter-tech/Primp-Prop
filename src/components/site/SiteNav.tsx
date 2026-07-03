import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links: { to: string; label: string }[] = [
  { to: "/properties", label: "Properties" },
  { to: "/manage", label: "Landlords" },
  { to: "/schemes", label: "Body Corporates" },
  { to: "/sell", label: "Sell" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="shrink-0" aria-label="Primo Properties home">
          <Logo />
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/leads"
            className="hidden text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-accent lg:inline-block"
          >
            Internal · Leads
          </Link>
          <Link
            to="/book"
            className="hidden bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent hover:text-accent-foreground md:inline-block"
          >
            Book Appointment
          </Link>
          <button
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setOpen(false)}
              className="mt-3 bg-foreground px-4 py-3 text-center text-sm font-semibold text-background"
            >
              Book Appointment
            </Link>
            <Link
              to="/leads"
              onClick={() => setOpen(false)}
              className="pt-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground"
            >
              Internal · Leads
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
