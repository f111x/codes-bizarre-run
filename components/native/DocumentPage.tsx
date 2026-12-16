// A written page: privacy, terms, cookies. One document, one column of
// reading, the site's own headings and its own footer.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function DocumentPage({ content, config }: NativePageProps) {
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
