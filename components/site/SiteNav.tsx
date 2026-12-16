"use client";

// The phone drawer for the header. The desktop nav and the drawer are one
// component so that the current page is marked the same way in both.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { uiStringsFor } from "@/lib/ui-strings";

export type SiteNavLink = { label: string; href: string };

export default function SiteNav({ links }: { links: SiteNavLink[] }) {
  const strings = uiStringsFor("en");
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href);

  return (
    <>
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
    </>
  );
}
