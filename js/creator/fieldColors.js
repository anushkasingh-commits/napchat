import { t } from "../i18n/t.js";
import { CARD_COLORS } from "../config/cardColors.js";

/**
 * Colour choice as a group of radio buttons with visible names.
 * Never colour alone: every swatch has its name (WCAG 1.4.1).
 *
 * @param {string} name - name of the radio group
 * @param {string} legend - group label
 * @param {string} value - selected colour id
 * @returns {string} HTML
 */
export function fieldColors(name, legend, value) {
  const items = CARD_COLORS.map((c) => `<label class="swatch"
      style="--swatch:${c.value}">
      <input type="radio" name="${name}" value="${c.id}"
        ${c.id === value ? "checked" : ""}>
      <span class="swatch-dot" aria-hidden="true"></span>
      ${t("color." + c.id)}
      <span class="chip-check" aria-hidden="true">✓</span></label>`)
    .join("");
  return `<fieldset class="field swatches"><legend>${legend}</legend>` +
    `${items}</fieldset>`;
}
