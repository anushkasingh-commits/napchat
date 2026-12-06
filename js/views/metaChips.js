import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/** Info fields of a method that are shown as small chips. */
const FIELDS = ["duration", "age", "group"];

/**
 * Show duration, age and group size of a method as chips.
 *
 * Uses a description list (<dl>), so screen readers read
 * "Duration: 75 minutes" as a pair.
 *
 * @param {object} meta - front matter of the method
 * @returns {string} HTML
 */
export function metaChips(meta) {
  const items = FIELDS.filter((key) => meta[key]).map((key) =>
    `<div class="chip"><dt>${t("meta." + key)}</dt>` +
    `<dd>${escapeHtml(meta[key])}</dd></div>`).join("");
  return items ? `<dl class="chips">${items}</dl>` : "";
}
