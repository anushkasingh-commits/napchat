/**
 * Return `value` if it is in the list of allowed values, else `fallback`.
 *
 * @param {*} value - value to check
 * @param {string[]} allowed - allowed values
 * @param {string} fallback - used when value is not allowed
 * @returns {string}
 */
export function pickFrom(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
