import { CARD_COLORS } from "../config/cardColors.js";

/**
 * The colour value (#rrggbb) of a card colour id.
 *
 * @param {string} id - e.g. "pink"
 * @returns {string} colour value
 */
export function cardColor(id) {
  return (CARD_COLORS.find((c) => c.id === id) || CARD_COLORS[0]).value;
}
