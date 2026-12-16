// What each code reward gives in A Bizarre Run. The visitor arrives from a code
// they are deciding to redeem: the page explains the items a reward can pay —
// Rokakaka Fruit, Stand Arrow, shiny Stand Arrow, Spin Ticket and cash — and
// which to chase first, then hands the reader to the code list and the steps.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function RewardsPage({ content, config }: NativePageProps) {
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
