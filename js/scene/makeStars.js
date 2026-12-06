/**
 * Make little stars for the night sky.
 *
 * Positions are random, so the sky looks a bit different every time.
 *
 * @param {number} count - how many stars
 * @returns {string} HTML of decorative <span> stars
 */
export function makeStars(count) {
  let html = "";
  for (let i = 0; i < count; i += 1) {
    const x = (Math.random() * 100).toFixed(1);
    const y = (Math.random() * 90).toFixed(1);
    const delay = (Math.random() * 4).toFixed(2);
    const size = Math.random() < 0.2 ? " star--big" : "";
    html += `<span class="star${size}" style="left:${x}%;top:${y}%;` +
      `animation-delay:-${delay}s"></span>`;
  }
  return html;
}
