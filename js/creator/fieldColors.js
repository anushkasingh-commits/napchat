import { t } from "../i18n/t.js";
import { CARD_COLORS } from "../config/cardColors.js";
import { fieldSwatches } from "./fieldSwatches.js";

/**
 * Colour chips for a character card (the card colours).
 *
 * @param {string} name - field name
 * @param {string} legend - visible group label
 * @param {string} value - chosen colour id
 * @returns {string} HTML
 */
export function fieldColors(name, legend, value) {
  const options = CARD_COLORS.map((c) =>
    ({ id: c.id, value: c.value, label: t("color." + c.id) }));
  return fieldSwatches(name, legend, options, value);
}
