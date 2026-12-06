/**
 * Draw a round bush for the meadow: two leafy clouds, dark behind
 * light. Colours come from CSS (.bush, .bush-dark).
 *
 * @param {number} x - middle of the bush (bottom edge)
 * @param {number} y - bottom of the bush
 * @param {number} size - 1 = normal size
 * @returns {string} SVG group
 */
export function drawBush(x, y, size) {
  const leaf = "M-22 0 C-30 -14 -18 -30 -7 -22 C-4 -38 16 -36 15 -21 " +
    "C27 -22 30 -4 18 0 Z";
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path class="bush-dark" d="${leaf}"
      transform="translate(14 -3) scale(0.85)"/>
    <path class="bush" d="${leaf}"/>
    <path class="bush-vein" d="M-4 0 Q-6 -10 -2 -18 M6 0 Q9 -9 7 -15"/>
  </g>`;
}
