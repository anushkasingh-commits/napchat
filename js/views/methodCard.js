import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { metaChips } from "./metaChips.js";

/**
 * A card that presents one ready-made method on the start page.
 *
 * @param {string} id - method id
 * @param {object} meta - front matter (title, summary, duration, ...)
 * @returns {string} HTML
 */
export function methodCard(id, meta) {
  const title = escapeHtml(meta.title || id);
  return `<li class="card method-card">
    <h3><a href="#/method/${id}">${title}</a></h3>
    <p>${escapeHtml(meta.summary || "")}</p>
    ${metaChips(meta)}
    <p class="card-more" aria-hidden="true">${t("home.openMethod")} →</p>
  </li>`;
}
