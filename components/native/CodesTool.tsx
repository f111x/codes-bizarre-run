"use client";

// The codes table is the site's tool: search it, filter it by status, copy a
// code. It reads the copy's own rows; nothing here invents a code, and every
// word it shows comes from lib/ui-strings.ts.

import { useMemo, useState } from "react";
import type { PageTable } from "@/lib/content";
import type { UiStrings } from "@/lib/ui-strings";

export type CodeRow = PageTable["rows"][number];

function columnIndex(columns: string[], match: RegExp): number {
  return columns.findIndex((column) => match.test(column.toLowerCase()));
}

function formatDay(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(match[3])} ${months[Number(match[2]) - 1] ?? match[2]} ${match[1]}`;
}

export default function CodesTool({
  table,
  strings,
}: {
  table: PageTable;
  strings: UiStrings;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState<string | null>(null);

  const codeIndex = columnIndex(table.columns, /code/) === -1 ? 0 : columnIndex(table.columns, /code/);
  const statusIndex = columnIndex(table.columns, /status/);
  const dateIndex = columnIndex(table.columns, /last|verified|read/);
  const sourceIndex = columnIndex(table.columns, /source/);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return table.rows.filter((row) => {
      if (filter !== "all" && row.status !== filter) return false;
      if (!needle) return true;
      return row.cells.some((cell) => cell.toLowerCase().includes(needle));
    });
  }, [filter, query, table.rows]);

  const workingCount = table.rows.filter((row) => row.status === "working").length;

  const statusLabel = (status: string) => {
    if (status === "working") return strings.toolStatusWorking;
    if (status === "expired") return strings.toolStatusExpired;
    if (status === "unconfirmed") return strings.toolStatusUnconfirmed;
    return status;
  };

  const filters = [
    { id: "all", label: strings.toolFilterAll },
    { id: "working", label: strings.toolFilterWorking },
    { id: "unconfirmed", label: strings.toolFilterUnconfirmed },
    { id: "expired", label: strings.toolFilterExpired },
  ];

  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard permission denied: the code stays visible in the table so it
      // can still be copied by hand.
    }
    setCopied(code);
    window.setTimeout(() => setCopied((current) => (current === code ? null : current)), 1800);
  }

  return (
    <div className="cbr-tool">
      <div className="cbr-tool-bar">
        <label className="cbr-field" htmlFor="code-search">
          <span className="cbr-field-label">{strings.toolSearchLabel}</span>
          <input
            id="code-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={strings.toolSearchPlaceholder}
            autoComplete="off"
          />
        </label>
        <div className="cbr-filters" role="group" aria-label={strings.toolFilterLabel}>
          {filters.map((option) => (
            <button
              key={option.id}
              type="button"
              className="cbr-chip"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="cbr-tool-status" role="status" aria-live="polite">
        {strings.toolShowing} {rows.length} {strings.toolOf} {table.rows.length} {strings.toolCodes} ·{" "}
        {strings.toolWorkingCount.replace("{count}", String(workingCount))}
      </p>

      {rows.length === 0 ? (
        <p className="cbr-empty">{strings.toolEmpty}</p>
      ) : (
        <div className="cbr-table-wrap">
          <table className="cbr-table cbr-table--codes">
            <caption className="cbr-sr-only">{table.caption}</caption>
            <thead>
              <tr>
                {table.columns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
                <th scope="col">
                  <span className="cbr-sr-only">{strings.toolCopyColumn}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => {
                const code = row.cells[codeIndex] ?? "";
                const isCopied = copied === code;
                return (
                  <tr key={`${row.recordKey ?? "row"}-${rowIndex}`}>
                    {row.cells.map((cell, index) => {
                      const label = table.columns[index];
                      if (index === codeIndex) {
                        return (
                          <td key={index} data-label={label} className="cbr-code-cell">
                            <code className="cbr-code">{cell}</code>
                          </td>
                        );
                      }
                      if (index === statusIndex && row.status) {
                        return (
                          <td key={index} data-label={label}>
                            <span className={`cbr-status cbr-status--${row.status}`}>
                              <span className="cbr-status-dot" aria-hidden="true" />
                              {statusLabel(row.status)}
                            </span>
                          </td>
                        );
                      }
                      if (index === dateIndex && row.observedAt) {
                        return (
                          <td key={index} data-label={label}>
                            <time dateTime={row.observedAt}>{formatDay(row.observedAt)}</time>
                          </td>
                        );
                      }
                      if (index === sourceIndex && row.sourceUrl) {
                        return (
                          <td key={index} data-label={label}>
                            <a href={row.sourceUrl} target="_blank" rel="noreferrer noopener">
                              {strings.toolSource}
                            </a>
                          </td>
                        );
                      }
                      return (
                        <td key={index} data-label={label}>
                          {cell}
                        </td>
                      );
                    })}
                    <td data-label={strings.toolCopyColumn} className="cbr-copy-cell">
                      <button
                        type="button"
                        className="cbr-copy"
                        onClick={() => copy(code)}
                        aria-label={`${strings.toolCopyAria}: ${code}`}
                        data-copied={isCopied ? "true" : "false"}
                      >
                        {isCopied ? strings.toolCopied : strings.toolCopy}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {table.lastCheckedAt ? (
        <p className="cbr-table-note">
          {strings.tableNotePrefix} <time dateTime={table.lastCheckedAt}>{formatDay(table.lastCheckedAt)}</time>
        </p>
      ) : null}
    </div>
  );
}
