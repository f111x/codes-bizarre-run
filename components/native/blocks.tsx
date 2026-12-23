// Shared blocks for the site's pages. Every page composes its own order from
// these; the blocks themselves stay plain so that one content shape (a list of
// items, a list of steps, a table, a paragraph) looks the same wherever it
// appears.

import type { PageImage, PageSection, PageTable } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { renderCopy } from "./copy";

export function SectionBody({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="cbr-prose">{renderCopy(text)}</p>;
}

export function ItemList({ items }: { items?: { title: string; body: string }[] }) {
  if (!items?.length) return null;
  return (
    <ul className="cbr-list">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{renderCopy(item.body)}</p>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps?: { title: string; body: string }[] }) {
  if (!steps?.length) return null;
  return (
    <ol className="cbr-steps">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="cbr-step-number" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{renderCopy(step.body)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function formatDate(value?: string | null): string {
  if (!value) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = months[Number(match[2]) - 1] ?? match[2];
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export function DataTable({ table }: { table: PageTable }) {
  const [first, ...rest] = table.columns;
  return (
    <div className="cbr-table-wrap">
      <table className="cbr-table">
        {table.caption ? <caption>{table.caption}</caption> : null}
        <thead>
          <tr>
            <th scope="col">{first}</th>
            {rest.map((column) => (
              <th scope="col" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${row.recordKey ?? "row"}-${rowIndex}`}>
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex} data-label={table.columns[cellIndex]}>
                  {renderCopy(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.lastCheckedAt ? (
        <p className="cbr-table-note">
          {uiStringsFor("en").tableNotePrefix}{" "}
          <time dateTime={table.lastCheckedAt}>{formatDate(table.lastCheckedAt)}</time>
        </p>
      ) : null}
    </div>
  );
}

export function Figure({ image, className }: { image?: PageImage; className?: string }) {
  if (!image) return null;
  const credit = image.credit
    ? image.sourceUrl
      ? <a href={image.sourceUrl}>{image.credit}</a>
      : image.credit
    : null;
  return (
    <figure className={className ? `cbr-figure ${className}` : "cbr-figure"}>
      <img src={image.src} alt={image.alt} loading="lazy" />
      {image.caption || credit ? (
        <figcaption>
          {image.caption}
          {credit ? <span className="cbr-figure-credit">{credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Section({
  section,
  aside,
  tone,
}: {
  section: PageSection;
  aside?: React.ReactNode;
  tone?: "plain" | "raised";
}) {
  return (
    <section
      id={section.id}
      className={tone === "raised" ? "cbr-section cbr-section--raised" : "cbr-section"}
      aria-labelledby={`${section.id}-title`}
    >
      <div className={aside ? "cbr-split" : undefined}>
        <div className="cbr-split-main">
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          <SectionBody text={section.body} />
          <ItemList items={section.items} />
          <StepList steps={section.steps} />
          {section.table ? <DataTable table={section.table} /> : null}
        </div>
        {aside ? <div className="cbr-split-aside">{aside}</div> : null}
      </div>
    </section>
  );
}
