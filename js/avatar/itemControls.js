import { t } from "../i18n/t.js";

/** Buttons for the chosen extra: [action, symbol, UI key]. */
const CONTROLS = [
  ["left", "←", "avatar.left"], ["up", "↑", "avatar.up"],
  ["down", "↓", "avatar.down"], ["right", "→", "avatar.right"],
  ["bigger", "+", "avatar.bigger"], ["smaller", "−", "avatar.smaller"],
  ["remove", "✕", "avatar.remove"],
];

/**
 * Move, resize or remove the chosen extra – without dragging
 * (WCAG 2.5.7: every drag also works with simple buttons).
 *
 * @param {boolean} active - is an extra chosen?
 * @returns {string} HTML
 */
export function itemControls(active) {
  const buttons = CONTROLS.map(([action, symbol, key]) => `<button
    type="button" class="icon-button item-ctl" data-item-ctl="${action}"
    aria-label="${t(key)}" title="${t(key)}" ${active ? "" : "disabled"}>
    <span aria-hidden="true">${symbol}</span></button>`).join("");
  return `<div class="item-controls" role="group"
    aria-label="${t("avatar.controls")}">${buttons}</div>`;
}
