// The site's own header and footer. The platform ships no chrome of its own:
// this file is the bar every page opens with and the map every page ends with.
//
// Design: Sodium Night Highway. Quiet chrome — a sticky asphalt bar, a sodium
// brand mark, one short row of links, and a phone drawer. All the colour in
// the site belongs to the tool; the chrome stays plain.

import config from "@/lib/site-config.json";
import SiteNav from "@/components/site/SiteNav";
import { uiStringsFor } from "@/lib/ui-strings";

export type ChromeLink = { label: string; href: string };

export function SiteHeader() {
  const links: ChromeLink[] = config.nav;
  const strings = uiStringsFor(config.language || "en");
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {strings.skipToContent}
      </a>
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label={strings.brandHomeLabel}>
          <img src={config.brandLogo} alt="" width={26} height={26} />
          <span>Codes Bizarre Run</span>
        </a>
        <SiteNav links={links} />
      </div>
    </header>
  );
}

export function SiteFooter() {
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
