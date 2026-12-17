// Expired A Bizarre Run codes, and why they stop working. The visitor arrives
// from the live list or from a code that failed: the page shows the expired
// record, why a code closes, and how to tell an expired code from a typo.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function ExpiredCodesPage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <PageHead content={content} />

        {content.sections.map((section) => (
          <ContentSection key={section.id} section={section} />
        ))}

        <FaqList faq={content.faq} title={strings.faqTitle} />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
