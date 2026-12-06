import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * The text of one button in the card menu: number and name.
 *
 * @param {object} card - character card
 * @param {number} i - position (0 = first)
 * @returns {string} HTML
 */
export function cardTabLabel(card, i) {
  const name = card.name.trim() || t("creator.cardN", { n: String(i + 1) });
  return `<span class="card-tab-nr" aria-hidden="true">${i + 1}</span>
    <span class="card-tab-name">${escapeHtml(name)}</span>`;
}
