// How to redeem a code in A Bizarre Run. The visitor arrives from a code they
// want to use: the page answers in the order they act — open the game, open
// the shop, paste, claim — and then covers what to do when it fails.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { latestCheckedAt } from "@/lib/last-updated";
import { uiStringsFor } from "@/lib/ui-strings";
import { Figure, formatDate } from "./blocks";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function RedeemCodesPage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  const updatedAt = latestCheckedAt(content);

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <PageHead content={content} />

        {updatedAt ? (
          <p className="page-updated">
            {strings.lastUpdated} <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          </p>
        ) : null}

        <Figure image={content.hero} />

        {content.sections.map((section) => (
          <ContentSection key={section.id} section={section} />
        ))}

        <FaqList faq={content.faq} title={strings.faqTitle} />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
