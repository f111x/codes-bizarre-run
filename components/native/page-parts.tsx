// The pieces every page of this site is composed from. The pages differ in
// what they carry; the parts below keep one type scale, one spacing scale and
// one alignment across the whole site.
//
// The copy itself never lives here: a page renders content/<key>.json's own
// sections, in that file's order.

import type { PageContent, PageSection, SiteConfig } from "@/lib/content";
import { DataTable, Figure, ItemList, SectionBody, StepList } from "./blocks";
import { renderCopy } from "./copy";

export type NativePageProps = { content: PageContent; config: SiteConfig };

/** The page's own heading, its one sentence and its calls to action. */
export function PageHead({ content }: { content: PageContent }) {
  return (
    <header className="page-head">
      <h1>{content.h1}</h1>
      <p className="lede">{renderCopy(content.heroText)}</p>
      {content.ctas?.length ? (
        <div className="cta-row">
          {content.ctas.map((cta) => (
            <a
              key={`${cta.label}-${cta.href}`}
              className={cta.primary ? "btn btn-primary" : "btn btn-ghost"}
              href={cta.href}
            >
              {cta.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

/** The page's calls to action, held until the closing section so the first
 * screen stays the headline and the tool. */
export function CtaRow({ ctas }: { ctas: NonNullable<PageContent["ctas"]> }) {
  if (!ctas?.length) return null;
  return (
    <div className="cta-row">
      {ctas.map((cta) => (
        <a
          key={cta.label}
          className={cta.primary ? "btn btn-primary" : "btn btn-ghost"}
          href={cta.href}
        >
          {cta.label}
        </a>
      ))}
    </div>
  );
}

/** One section of a page: its heading, its text, its picture, its list, its
 * steps, its table. The order inside a section is the order a reader needs
 * them. */
export function ContentSection({
  section,
  aside,
  children,
}: {
  section: PageSection;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section id={section.id} className="cbr-section" aria-labelledby={`${section.id}-title`}>
      <div className={aside ? "cbr-split" : undefined}>
        <div className="cbr-split-main">
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          <SectionBody text={section.body} />
          {section.image ? <Figure image={section.image} /> : null}
          <ItemList items={section.items} />
          <StepList steps={section.steps} />
          {section.table ? <DataTable table={section.table} /> : null}
          {children}
        </div>
        {aside ? <div className="cbr-split-aside">{aside}</div> : null}
      </div>
    </section>
  );
}

/** The questions a page's visitor still has, asked in the page's own words. */
export function FaqList({ faq, title }: { faq?: PageContent["faq"]; title: string }) {
  if (!faq?.length) return null;
  return (
    <section className="cbr-section" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{title}</h2>
      <dl className="cbr-faq">
        {faq.map((entry) => (
          <div key={entry.question} className="cbr-faq-item">
            <dt>{entry.question}</dt>
            <dd>{renderCopy(entry.answer)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
