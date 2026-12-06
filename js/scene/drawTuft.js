/**
 * Draw a little tuft of grass: a hand-drawn "mm" line.
 *
 * @param {number} x - left end
 * @param {number} y - ground line
 * @returns {string} SVG path
 */
export function drawTuft(x, y) {
  return `<path class="tuft" d="M${x} ${y} q3 -13 7 0 q3 -13 7 0
    q3 -11 6 0"/>`;
}
