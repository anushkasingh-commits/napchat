import { t } from "../i18n/t.js";

/**
 * Slide-show buttons under the card forms: back, "card 2 of 3",
 * forward, and remove the open card.
 *
 * @param {number} count - number of cards
 * @param {number} current - open card
 * @returns {string} HTML
 */
export function cardPager(count, current) {
  const remove = count > 1 ? `<button type="button"
    class="button button--danger button--small" data-card-remove>
    ${t("creator.removeCard")}</button>` : "";
  return `<div class="card-pager">
    <button type="button" class="button button--ghost button--small"
      data-card-step="-1" ${current === 0 ? "disabled" : ""}>
      <span aria-hidden="true">←</span> ${t("creator.prevCard")}</button>
    <span class="card-count" id="card-count">${t("creator.cardOf",
      { n: String(current + 1), total: String(count) })}</span>
    <button type="button" class="button button--ghost button--small"
      data-card-step="1" ${current >= count - 1 ? "disabled" : ""}>
      ${t("creator.nextCard")} <span aria-hidden="true">→</span></button>
    ${remove}
  </div>`;
}
