import { t } from "../i18n/t.js";
import { MAX_CARDS } from "../config/maxCards.js";
import { cardColor } from "../play/cardColor.js";
import { cardTabLabel } from "./cardTabLabel.js";

/**
 * Quick menu above the card forms: one button per card and "+".
 * The pressed button shows which card is open (aria-pressed).
 *
 * @param {object[]} cards - character cards
 * @param {number} current - open card
 * @returns {string} HTML
 */
export function cardTabs(cards, current) {
  const tabs = cards.map((card, i) => `<button type="button"
    class="card-tab" data-card-go="${i}"
    aria-pressed="${i === current}"
    style="--swatch:${cardColor(card.color)}">
    ${cardTabLabel(card, i)}</button>`).join("");
  const full = cards.length >= MAX_CARDS;
  const add = full ? "" : `<button type="button"
    class="card-tab card-tab--add" data-card-add>
    <span aria-hidden="true">+</span>
    <span class="visually-hidden">${t("creator.addCard")}</span></button>`;
  return `<div class="card-tabs" role="group"
    aria-label="${t("creator.cardMenu")}">${tabs}${add}</div>
    ${full ? `<p class="field-hint">${t("creator.cardsFull")}</p>` : ""}`;
}
