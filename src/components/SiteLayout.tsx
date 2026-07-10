import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { WhatsAppFloat } from "./WhatsAppFloat";
import logoAsset from "@/assets/felicitous-logo-full.png.asset.json";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/leadership", label: "Leadership" },
  { to: "/services", label: "Services" },
  { to: "/offers", label: "Offers" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

function Brand({ variant = "header" }: { variant?: "header" | "footer" }) {
  const cls = variant === "header" ? "h-10 md:h-12" : "h-16 md:h-20";
  return (
    <Link to="/" className="inline-flex items-center" aria-label="Felicitous Tours & Travels — Home">
      <img
        src={logoAsset.url}
        alt="Felicitous Tours & Travels Ltd"
        className={`${cls} w-auto object-contain ${variant === "footer" ? "bg-cream p-3" : ""}`}
      />
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 md:px-10 flex items-center justify-between h-16 md:h-20">
          <Brand />
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[13px] tracking-wide uppercase text-navy/80 hover:text-navy transition-colors [&.active]:text-navy [&.active]:font-medium"
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center bg-gold text-navy-deep px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-gold/85 transition-colors"
          >
            Plan Your Journey
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-navy p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-border bg-cream">
            <div className="px-5 py-6 flex flex-col gap-4">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-wider text-navy/90"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center bg-gold text-navy-deep px-5 py-3 text-xs uppercase tracking-[0.18em] font-medium"
              >
                Plan Your Journey
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-navy-deep text-cream mt-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Brand variant="footer" />
            <p className="mt-5 max-w-md text-cream/70 text-sm leading-relaxed">
              Your journey begins with us, and we make it Felicitous. Boutique travel
              management from Victoria Island, Lagos.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold font-sans font-medium">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold font-sans font-medium">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="mt-0.5 text-gold shrink-0" />
                <span>+234 902 628 2704<br/>+234 803 717 4729</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 text-gold shrink-0" />
                <a href="mailto:Info@travelwithfelicitous.com.ng" className="break-all hover:text-gold">Info@travelwithfelicitous.com.ng</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram size={14} className="mt-0.5 text-gold shrink-0" />
                <a href="https://instagram.com/felicitoustoursandtravelsltd" className="hover:text-gold">@felicitoustoursandtravelsltd</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 text-gold shrink-0" />
                <span>House J9B, Close 1, Road 3, VGC Estate, Lekki-Epe Expressway, Lagos</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto max-w-7xl px-5 md:px-10 py-6 text-xs text-cream/50 flex flex-col md:flex-row items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} Felicitous Tours & Travels Ltd. All rights reserved.</p>
            <p className="uppercase tracking-[0.2em]">Lagos · Nigeria</p>
          </div>
        </div>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}