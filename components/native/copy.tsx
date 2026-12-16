// The site's copy renderer. The approved copy is written as plain text with
// two marks: a [label](href) link and **bold**. Every page renders the copy
// through this one helper, so a link in the copy is a real link on the page
// and never a pair of visible brackets.

import type { ReactNode } from "react";

const MARK = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function renderCopy(text?: string | null): ReactNode {
  if (!text) return null;
  const parts: ReactNode[] = [];
  let cursor = 0;
  MARK.lastIndex = 0;
  let match = MARK.exec(text);
  while (match) {
    if (match.index > cursor) parts.push(text.slice(cursor, match.index));
    if (match[1] !== undefined) {
      parts.push(
        <a key={`link-${match.index}`} href={match[2]}>
          {match[1]}
        </a>,
      );
    } else {
      parts.push(
        <strong key={`bold-${match.index}`}>{match[3]}</strong>,
      );
    }
    cursor = match.index + match[0].length;
    match = MARK.exec(text);
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}
