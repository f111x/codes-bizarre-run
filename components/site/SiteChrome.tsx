"use client";

// The site's own header and footer. The platform ships no chrome of its own:
// this file is the bar every page opens with and the map every page ends with.
//
// Design: Sodium Night Highway. Quiet chrome — a sticky asphalt bar, a sodium
// brand mark, one short row of links, and a phone drawer. All the colour in
// the site belongs to the tool; the chrome stays plain.
//
// The header is a client component on purpose: it marks the current page with
// aria-current from usePathname, so no page has to pass its own path. Each page
// hands it the SiteConfig it already holds; the optional currentPath lets a
// composed or frozen page render the same header. The desktop nav and the phone
// drawer are drawn here together so the current page is marked the same way in
// both.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";

export type ChromeLink = { label: string; href: string };

export function SiteHeader({
  config,
  currentPath,
}: {
  config: SiteConfig;
  currentPath?: string;
}) {
  const links: ChromeLink[] = config.nav;
  const strings = uiStringsFor(config.language || "en");
  const [open, setOpen] = useState(false);
  const livePath = usePathname() || "/";
  const pathname = currentPath ?? livePath;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {strings.skipToContent}
      </a>
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label={strings.brandHomeLabel}>
          {config.brandLogo ? (
            <img src={config.brandLogo} alt="" width={26} height={26} />
          ) : null}
          <span>{config.brandName}</span>
        </a>
        <nav className="nav" aria-label={strings.navPrimaryLabel}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-drawer"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? strings.navClose : strings.navMenu}
        </button>
        <div className="nav-drawer" id="site-nav-drawer" data-open={open ? "true" : "false"}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ config }: { config: SiteConfig }) {
  const groups = config.footerGroups as { title: string; links: ChromeLink[] }[];
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {groups.map((group) => (
          <div key={group.title} className="footer-group">
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="footer-note">{config.footerNote}</p>
    </footer>
  );
}
