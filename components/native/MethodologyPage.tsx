// How the codes on this site are verified in A Bizarre Run. The visitor arrives
// from a status on the home code table or a page that links here: the page
// explains the one test that settles a code — the game's own code box — then
// what Active, Unconfirmed and Expired mean, and how each code is tested here.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function MethodologyPage({ content, config }: NativePageProps) {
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
