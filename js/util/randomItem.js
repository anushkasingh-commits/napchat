/**
 * Pick one random entry from a list.
 *
 * @template T
 * @param {T[]} list - any non-empty list
 * @returns {T} one entry
 */
export function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}
