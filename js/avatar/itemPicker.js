import { t } from "../i18n/t.js";
import { ITEMS } from "./itemShapes.js";

/**
 * Buttons to put an extra on the cat (each click adds one).
 * Each button shows a small picture of the extra.
 *
 * @returns {string} HTML
 */
export function itemPicker() {
  const buttons = ITEMS.map((item) => `<button type="button"
    class="item-add" data-add-item="${item.id}">
    <svg viewBox="-45 -45 90 90" aria-hidden="true" focusable="false">
      ${item.svg}</svg>
    <span>${t("avatar.item." + item.id)}</span></button>`).join("");
  return `<div class="item-picker" role="group"
    aria-label="${t("avatar.addTitle")}">${buttons}</div>`;
}
