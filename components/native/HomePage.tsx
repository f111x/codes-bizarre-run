// The home page. The table of codes is the protagonist: it sits under the
// headline, in the first screen, and every section below it answers a
// question the table raised. Nothing sits between the headline and the tool —
// the one sentence and the calls to action live below it, where a visitor
// reads them after they have already copied a code.

import { Fragment } from "react";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import type { PageContent } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import CodesTool from "./CodesTool";
import { renderCopy } from "./copy";
import { ContentSection, FaqList, type NativePageProps } from "./page-parts";

type HomeCtas = NonNullable<PageContent["ctas"]>;

/** The page's calls to action, held until the closing section so the first
 * screen stays the headline and the tool. */
function CtaRow({ ctas }: { ctas: HomeCtas }) {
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

export default function HomePage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  const lastSection = content.sections.length - 1;

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <header className="page-head cbr-home-head">
          <h1>{content.h1}</h1>
        </header>

        {content.sections.map((section, index) => {
          if (!section.table) {
            const closing = index === lastSection;
            return (
              <Fragment key={section.id}>
                {closing ? (
                  <FaqList faq={content.faq} title={strings.faqTitle} />
                ) : null}
                <ContentSection section={section}>
                  {closing ? <CtaRow ctas={content.ctas} /> : null}
                </ContentSection>
              </Fragment>
            );
          }
          return (
            <section
              key={section.id}
              id={section.id}
              className="cbr-section cbr-tool-section"
              aria-labelledby={`${section.id}-title`}
            >
              <div className="cbr-split-main">
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                <CodesTool table={section.table} strings={strings} />
                {section.body ? (
                  <p className="cbr-prose">{renderCopy(section.body)}</p>
                ) : null}
                {content.heroText ? (
                  <p className="cbr-home-answer">{renderCopy(content.heroText)}</p>
                ) : null}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter config={config} />
    </>
  );
}