import { Link } from "@tanstack/react-router";

import { services } from "@/content/services";
import { Logo } from "./Logo";
import { LEGAL_NAV, PRIMARY_NAV } from "./nav";
import { NewsletterForm } from "./NewsletterForm";
import { Placeholder } from "./Placeholder";

const linkClass = "text-sm text-ivory/75 transition-colors hover:text-ivory";

export function SiteFooter() {
  return (
    <footer className="no-print bg-primary text-primary-foreground">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Meridian Wealth Partners — home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
              Independent wealth advisory for individuals and families in Toronto, grounded in research
              and plain language.
            </p>
          </div>

          <nav aria-label="Footer — explore" className="lg:col-span-2">
            <h2 className="eyebrow-on-dark">Explore</h2>
            <ul className="mt-5 space-y-3">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer — services" className="lg:col-span-2">
            <h2 className="eyebrow-on-dark">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to="/services/$slug" params={{ slug: service.slug }} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow-on-dark">Research notes</h2>
            <p className="mt-5 mb-5 text-sm leading-relaxed text-ivory/70">
              Occasional, unhurried writing on markets, planning and family wealth.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <section aria-labelledby="footer-regulatory" className="mt-14 border-t border-ivory/15 pt-8">
          <h2 id="footer-regulatory" className="eyebrow-on-dark">
            Regulatory information &amp; disclosures
          </h2>
          <div className="mt-4 grid gap-4 text-xs leading-relaxed text-ivory/65 md:grid-cols-2 md:gap-10">
            <p>
              <Placeholder>
                Firm to supply and verify: legal entity name, registration category, regulator(s) and
                jurisdictions of registration
              </Placeholder>
            </p>
            <p>
              Content on this website is general information only and is not investment, tax or legal
              advice. Investing involves risk, including possible loss of principal. See our{" "}
              <Link to="/disclosures" className="link-underline text-ivory">
                full disclosures
              </Link>
              .
            </p>
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-5 border-t border-ivory/15 pt-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Meridian Wealth Partners. Toronto, Ontario, Canada.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LEGAL_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-ivory">
                    {item.label}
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
