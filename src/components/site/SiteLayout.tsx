import { SiteBackdrop } from "@/components/site/SiteBackdrop";
import { useState, type ReactNode } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useHeaderScrollState, useScrollReveal } from "@/hooks/use-scroll-reveal";
import logoAsset from "@/assets/uzomuta-logo.png";

export type SitePage = "home" | "about" | "programs" | "birthday" | "events" | "gallery" | "learning" | "contact" | "faq" | "register";
export type SitePath = "/" | "/about" | "/programs" | "/birthday-parties" | "/events" | "/gallery" | "/learning" | "/contact" | "/faq" | "/register";

const navigation: { label: string; to: SitePath; page: SitePage }[] = [
  { label: "About", to: "/about", page: "about" },
  { label: "Programs", to: "/programs", page: "programs" },
  { label: "Birthday parties", to: "/birthday-parties", page: "birthday" },
  { label: "Events", to: "/events", page: "events" },
  { label: "Gallery", to: "/gallery", page: "gallery" },
  { label: "Learning", to: "/learning", page: "learning" },
  { label: "Contact", to: "/contact", page: "contact" },
];

export function ActionLink({
  to,
  children,
  variant = "default",
}: {
  to: SitePath;
  children: ReactNode;
  variant?: "default" | "outline" | "secondary";
}) {
  return (
    <Button asChild variant={variant} size="lg">
      <Link to={to}>
        {children}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="page-intro__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro__description">{description}</p>
        {children ? <div className="page-intro__actions">{children}</div> : null}
      </div>
      {image ? (
        <div className="page-intro__image">
          <img src={image.src} alt={image.alt} />
        </div>
      ) : null}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__copy">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function SiteLayout({ page, children }: { page: SitePage; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useScrollReveal(page);
  useHeaderScrollState(setScrolled);

  return (
    <div className="site-shell">
      <SiteBackdrop />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="site-header__inner">
          <Link className="site-logo" to="/" aria-label="Uzo Muta STEM home" onClick={() => setMenuOpen(false)}>
            <span className="site-logo__image">
              <img src={logoAsset} alt="Uzo Muta STEM" />
            </span>
          </Link>

          <nav className="site-nav__desktop" aria-label="Primary navigation">
            <div className="site-nav__links">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  className="site-nav__link"
                  to={item.to}
                  aria-current={page === item.page ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <Button className="site-header__cta" asChild size="sm">
            <Link to="/register">Register <ArrowRight aria-hidden="true" /></Link>
          </Button>

          <Button
            className="site-mobile-trigger"
            type="button"
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav className="site-mobile-menu" data-open={menuOpen} aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={page === item.page ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="site-mobile-menu__cta">
            <Button asChild className="w-full">
              <Link to="/register" onClick={() => setMenuOpen(false)}>Register <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="site-content site-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Link className="site-logo" to="/" aria-label="Uzo Muta STEM home">
              <span className="site-logo__image">
                <img src={logoAsset} alt="Uzo Muta STEM" />
              </span>
            </Link>
            <p>A hands-on path to learn, make and explore the ideas shaping tomorrow.</p>
          </div>
          <div className="site-footer__column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/events">Events & activities</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Get started</h2>
            <ul>
              <li><Link to="/register">Registration</Link></li>
              <li><Link to="/birthday-parties">Birthday parties</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Say hello</h2>
            <ul>
              <li><a href="mailto:joynereke@gmail.com">joynereke@gmail.com</a></li>
              <li><a href="https://www.instagram.com/uzomutastemprogram" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><p>Facebook · Uzo Muta STEM</p></li>
            </ul>
          </div>
          <div className="site-footer__bottom">
            <p>© Uzo Muta STEM</p>
            <p>Curiosity, creativity and learning by doing.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}