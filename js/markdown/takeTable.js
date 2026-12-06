import { renderInline } from "./renderInline.js";
import { escapeHtml } from "./escapeHtml.js";
import { splitRow } from "./splitRow.js";

/**
 * Read a Markdown table.
 *
 * The table sits in a box that can scroll sideways on small screens.
 * The box is focusable and named after the last heading, so keyboard
 * and screen reader users can scroll it too (WCAG 2.1.1, 1.3.1).
 *
 * @param {string[]} lines - all lines
 * @param {number} start - header line
 * @param {object} ctx - render context, uses ctx.label
 * @returns {{html: string, next: number}}
 */
export function takeTable(lines, start, ctx) {
  const head = splitRow(lines[start]);
  let i = start + 2;
  const rows = [];
  while (i < lines.length && /^\|/.test(lines[i].trim())) {
    rows.push(splitRow(lines[i]));
    i += 1;
  }
  // An empty header cell is no header: use <td> (screen readers).
  const th = head
    .map((c) => c ? `<th scope="col">${renderInline(c)}</th>` : "<td></td>")
    .join("");
  const body = rows
    .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`)
      .join("")}</tr>`)
    .join("");
  // Two tables in one section get "(2)", "(3)": names stay unique.
  const base = ctx.label || "Table";
  ctx.tables[base] = (ctx.tables[base] || 0) + 1;
  const count = ctx.tables[base];
  const label = escapeHtml(count > 1 ? `${base} (${count})` : base);
  const html =
    `<div class="table-wrap" role="region" tabindex="0" ` +
    `aria-label="${label}"><table><thead><tr>${th}</tr></thead>` +
    `<tbody>${body}</tbody></table></div>`;
  return { html, next: i };
}
