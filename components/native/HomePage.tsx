// The home page. The table of codes is the protagonist: it sits under the
// headline, in the first screen, and every section below it answers a
// question the table raised.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import CodesTool from "./CodesTool";
import { renderCopy } from "./copy";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function HomePage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHead content={content} />

        {content.sections.map((section) => {
          const table = section.table;
          if (!table) {
            return <ContentSection key={section.id} section={section} />;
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
                {section.body ? <p className="cbr-prose">{renderCopy(section.body)}</p> : null}
                <CodesTool table={table} strings={strings} />
              </div>
            </section>
          );
        })}

        <FaqList faq={content.faq} title={strings.faqTitle} />
      </main>
      <SiteFooter />
    </>
  );
}
