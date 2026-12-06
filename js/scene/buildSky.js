import { drawCloud } from "./drawCloud.js";
import { makeStars } from "./makeStars.js";

/**
 * Clouds for the day sky: [top in %, seconds per trip, size].
 * Negative delays spread them out, so the sky is never empty.
 */
const CLOUDS = [
  [8, 70, 1], [40, 95, 0.7], [18, 120, 1.3], [55, 85, 0.8], [30, 140, 1],
];

/**
 * Fill the decorative sky behind the header.
 *
 * Day: drifting clouds. Night: stars and a moon.
 * The logo cat and the jellyqda jellyfish are drawn right in
 * index.html, so they show at once, even before JavaScript runs.
 * Everything here is aria-hidden: it is decoration only.
 */
export function buildSky() {
  const sky = document.getElementById("sky");
  if (!sky) return;
  const clouds = CLOUDS.map(([top, dur, scale], i) =>
    `<div class="cloud day-only" style="--top:${top}%;--dur:${dur}s;` +
    `--scale:${scale};animation-delay:-${i * dur / 4}s">` +
    `${drawCloud()}</div>`).join("");
  sky.innerHTML = clouds +
    `<div class="stars night-only">${makeStars(46)}</div>` +
    `<div class="moon night-only"></div>`;
}
