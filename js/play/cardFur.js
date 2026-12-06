/** Fur colour classes, one per card position. */
const FURS = ["fur-cream", "fur-grey", "fur-ginger", "fur-dusk"];

/**
 * The fur colour class for the cat of card number i.
 * (In round 3 the groups design their own avatar.)
 *
 * @param {number} i - card position (0 = first)
 * @returns {string} CSS class
 */
export function cardFur(i) {
  return FURS[i % FURS.length];
}
