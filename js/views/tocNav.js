import { t } from "../i18n/t.js";

/**
 * A table of contents for long texts (WCAG 2.4.5: more than one way
 * to find something).
 *
 * Links look like "#/method/<id>/<section>", so the router can scroll
 * to the right heading.
 *
 * @param {string} base - route without section, e.g. "#/method/x"
 * @param {{id: string, html: string}[]} headings - level-2 headings
 * @returns {string} HTML, or "" when there are fewer than 3 headings
 */
export function tocNav(base, headings) {
  if (headings.length < 3) return "";
  const items = headings.map((h) =>
    `<li><a href="${base}/${h.id}">${h.html}</a></li>`).join("");
  return `<nav class="toc" aria-labelledby="toc-title">
    <h2 id="toc-title" class="toc-title">${t("content.toc")}</h2>
    <ol>${items}</ol></nav>`;
}
