import { t } from "../i18n/t.js";

/**
 * The extras that are on the cat, as buttons. The pressed one is the
 * chosen extra: move it with the arrow keys or the buttons below.
 *
 * @param {object[]} items - avatar items
 * @param {number} selected - chosen item, -1 for none
 * @returns {string} HTML
 */
export function itemList(items, selected) {
  if (!items.length) return `<p class="field-hint">${t("avatar.none")}</p>`;
  const list = items.map((item, k) => `<li><button type="button"
    class="item-chosen" data-pick-item="${k}"
    aria-pressed="${k === selected}"
    aria-describedby="item-keys">${k + 1}. ${t("avatar.item." + item.id)}
    </button></li>`).join("");
  return `<ul class="item-list">${list}</ul>
    <p class="field-hint" id="item-keys">${t("avatar.keys")}</p>`;
}
