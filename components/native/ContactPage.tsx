// Contact and code reports. The visitor arrives with a code that did not work
// or a code we have not published: the address and the form are the first
// things on the page, and the copy below tells them what happens next.

import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import ContactForm from "./ContactForm";
import { ContentSection, FaqList, PageHead, type NativePageProps } from "./page-parts";

export default function ContactPage({ content, config }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  const sections = content.sections;

  // The form sits beside the first section that answers "how do I reach
  // you", so the way to write is on the screen as soon as the visitor lands.
  const anchorIndex = Math.max(
    0,
    sections.findIndex((section) => /email|contact|address|report/i.test(section.id)),
  );

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <PageHead content={content} />

        {sections.map((section, index) =>
          index === anchorIndex ? (
            <ContentSection
              key={section.id}
              section={section}
              aside={
                <div className="aside-card">
                  <h2 className="aside-card__title">{strings.contactHeading}</h2>
                  <ContactForm strings={strings} />
                </div>
              }
            />
          ) : (
            <ContentSection key={section.id} section={section} />
          ),
        )}

        <FaqList faq={content.faq} title={strings.faqTitle} />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
