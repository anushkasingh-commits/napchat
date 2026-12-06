/**
 * Turn a value into a whole number between min and max.
 *
 * @param {*} value - anything
 * @param {number} min - smallest allowed
 * @param {number} max - largest allowed
 * @param {number} fallback - used when value is not a number
 * @returns {number}
 */
export function clampNumber(value, min, max, fallback) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}
