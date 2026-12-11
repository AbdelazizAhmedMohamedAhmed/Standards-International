import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "./Logo";
import { TradeImage } from "./TradeImage";
import type { TradePhoto } from "@/lib/trade-photos";
// Brand marks from Simple Icons v13 (CC0).
import linkedinMark from "@/assets/social/linkedin.svg";
import facebookMark from "@/assets/social/facebook.svg";
import { companyContact, companyProfiles } from "@/lib/site-content";
import { getWhatsAppLink } from "@/lib/whatsapp";

const nav = [
  { to: "/about", label: "About" },
  { to: "/international-buyer-services", label: "Buyer Services" },
  { to: "/export-development-services", label: "Export Development" },
  { to: "/industries", label: "Industries" },
  { to: "/how-we-work", label: "How We Work" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" aria-label="Home">
          <Logo />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative py-2 text-sm font-medium text-navy transition-colors hover:text-primary"
              activeProps={{
                className:
                  "text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-primary",
              }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-navy"
          >
            Contact
          </Link>
        </nav>
        <button
          ref={menuButton}
          type="button"
          className="inline-flex size-11 items-center justify-center text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <div className="container-x flex flex-col py-4">
          {[...nav, { to: "/contact", label: "Contact" } as const].map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="py-3 font-medium text-navy"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

const serviceLinks = [
  { to: "/services", label: "All Services" },
  { to: "/international-buyer-services", label: "International Buyer Services" },
  { to: "/export-development-services", label: "Export Development Services" },
  { to: "/industries", label: "Industries" },
] as const;

const companyLinks = [
  { to: "/about", label: "About" },
  { to: "/how-we-work", label: "How We Work" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

const policyLinks = [
  { to: "/terms", label: "Terms of Use" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/credits", label: "Photo & video credits" },
] as const;

const socialMarks = { LinkedIn: linkedinMark, Facebook: facebookMark } as const;

const footerLinkClass =
  "text-navy-foreground/85 underline-offset-4 hover:text-navy-foreground hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-navy text-navy-foreground">
      <div className="container-x">
        <div className="flex flex-col gap-4 border-b border-navy-foreground/15 py-8 lg:flex-row lg:items-center lg:justify-between lg:py-10">
          <h2 className="font-serif text-2xl font-medium text-navy-foreground md:text-3xl">
            Start a trade inquiry
          </h2>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <Link
              to="/submit-a-sourcing-request"
              className="inline-flex min-h-11 items-center justify-between gap-2 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-background hover:text-navy"
            >
              Submit a Sourcing Request <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              to="/submit-your-product"
              className="inline-flex min-h-11 items-center justify-between gap-2 border border-navy-foreground/50 px-4 py-2 text-sm font-semibold transition-colors hover:bg-background hover:text-navy"
            >
              Submit Your Product <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.7fr_1.25fr] lg:py-14">
          <div>
            <Link to="/" aria-label="Standards International home">
              <Logo inverse />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-foreground/80">
              International sourcing and export development for international buyers and Egyptian
              manufacturers.
            </p>
            <ul aria-label="Social profiles" className="mt-5 flex flex-wrap gap-2 text-sm">
              {companyProfiles.map(({ name, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-navy-foreground/25 px-3 font-semibold transition-colors hover:border-gold hover:bg-navy-foreground/10"
                  >
                    <img src={socialMarks[name]} alt="" width={16} height={16} />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {[
            { label: "Services", links: serviceLinks },
            { label: "Company", links: companyLinks },
          ].map(({ label, links }) => (
            <nav key={label} aria-label={`Footer ${label.toLowerCase()}`}>
              <h2 className="eyebrow !text-gold">{label}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className={footerLinkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="eyebrow !text-gold">Get in touch</h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-navy-foreground/85">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-gold" />
              {companyContact.location}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["General inquiries", companyContact.generalEmail],
                ["Buyer inquiries", companyContact.salesEmail],
                ["Manufacturer inquiries", companyContact.partnerEmail],
              ].map(([label, email]) => (
                <li key={email}>
                  <span className="block text-xs text-navy-foreground/70">{label}</span>
                  <a href={`mailto:${email}`} className={`break-words ${footerLinkClass}`}>
                    {email}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${footerLinkClass}`}
                >
                  <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-gold" />
                  WhatsApp: {companyContact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-navy-foreground/15 pt-5 pb-20 text-xs text-navy-foreground/75 sm:flex-row sm:flex-wrap sm:justify-between">
          <p>© {new Date().getFullYear()} STANDARDS for International Trade</p>
          <nav aria-label="Footer policies">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {policyLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={footerLinkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  photo?: TradePhoto;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-section">
      <div
        className={
          photo
            ? "container-x grid items-center gap-7 py-9 sm:py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10 lg:gap-16 lg:py-16"
            : "container-x py-10 sm:py-14 md:py-16"
        }
      >
        <div className="min-w-0">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-foreground/85 md:text-lg">
            {intro}
          </p>
          {children}
        </div>
        {photo && (
          <div className="relative min-w-0 border-b-2 border-gold bg-muted">
            <TradeImage
              photo={photo}
              priority
              className="aspect-[16/8] w-full object-cover md:aspect-[4/3]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
