import { drawCloud } from "./drawCloud.js";
import { drawJelly } from "./drawJelly.js";
import { makeStars } from "./makeStars.js";
import { drawLogoCat } from "./drawLogoCat.js";

/**
 * Clouds for the day sky: [top in %, seconds per trip, size].
 * Negative delays spread them out, so the sky is never empty.
 */
const CLOUDS = [
  [8, 70, 1], [40, 95, 0.7], [18, 120, 1.3], [55, 85, 0.8], [30, 140, 1],
];

/**
 * Fill the decorative sky behind the header (and draw the logo cat).
 *
 * Day: drifting clouds. Night: stars and a moon.
 * The jellyqda jellyfish is a link in index.html (a link must not sit
 * inside hidden decoration); here it only gets its drawing.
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
  // The "h" of the logo becomes the little cat.
  const h = document.querySelector(".logo-h");
  if (h) {
    h.innerHTML = drawLogoCat() + '<span class="visually-hidden">h</span>';
  }
  const link = document.querySelector(".jelly-link");
  if (link) link.innerHTML = drawJelly("jq-sky");
}
