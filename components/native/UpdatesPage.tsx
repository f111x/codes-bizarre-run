// The dated record of what each A Bizarre Run update changed. The visitor
// arrives because the live list moved: the page says what a weekly update can
// change, how a row earns its verified date, and closes back at the live code
// list where a logged change becomes a code they can redeem now.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { renderCopy } from "./copy";
import { ContentSection, CtaRow, FaqList, type NativePageProps } from "./page-parts";

export default function UpdatesPage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <header className="page-head">
          <h1>{content.h1}</h1>
          <p className="lede">{renderCopy(content.heroText)}</p>
        </header>

        {content.sections.map((section) => (
          <ContentSection key={section.id} section={section} />
        ))}

        <FaqList faq={content.faq} title={strings.faqTitle} />

        {/* The one closing hand-off back to the live code list. */}
        {content.ctas?.length ? (
          <div className="cbr-section">
            <CtaRow ctas={content.ctas} />
          </div>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}
