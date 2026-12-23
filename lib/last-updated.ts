// The newest date a page's own copy or data carries. Pure, so both the page
// renderer (structured data) and the pages themselves (a visible marker) read
// the same value.

import type { PageContent } from "./content";

/** The newest date found in the page (YYYY-MM-DD), or null when it has none. */
export function latestCheckedAt(content: PageContent): string | null {
  const candidates: string[] = [];
  const add = (value: unknown) => {
    if (typeof value === "string") {
      const match = value.match(/\d{4}-\d{2}-\d{2}/);
      if (match) candidates.push(match[0]);
    }
  };
  add(content.heroText);
  for (const section of content.sections ?? []) {
    add(section.body);
    add(section.table?.lastCheckedAt);
    for (const row of section.table?.rows ?? []) add(row.observedAt);
    for (const item of section.items ?? []) add(item.body);
  }
  const scan = (value: unknown): void => {
    if (Array.isArray(value)) { value.forEach(scan); return; }
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (key === "dateModified" || key === "datePublished") add(child);
      scan(child);
    }
  };
  scan(content.schema);
  if (!candidates.length) {
    const nested = JSON.stringify(content).match(/\d{4}-\d{2}-\d{2}/g) ?? [];
    candidates.push(...nested);
  }
  candidates.sort();
  return candidates.at(-1) ?? null;
}
