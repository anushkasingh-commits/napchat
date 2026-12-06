import { drawBush } from "./drawBush.js";
import { drawTuft } from "./drawTuft.js";

/** Bushes: [x, y, size]. */
const BUSHES = [[110, 104, 1], [1125, 112, 1.4], [300, 186, 0.8],
  [985, 196, 0.85]];

/** Grass tufts: [x, y]. */
const TUFTS = [[200, 118], [520, 92], [760, 168], [880, 120],
  [1060, 150], [60, 196], [640, 205], [420, 200]];

/** Light and dark spots on the grass: [x, y, width, class]. */
const SPOTS = [[260, 112, 42, "patch"], [700, 80, 46, "patch"],
  [1010, 134, 52, "patch"], [560, 176, 40, "patch"],
  [320, 146, 36, "shade"], [880, 176, 40, "shade"],
  [1150, 200, 34, "shade"]];

/**
 * Draw the rolling hills of the footer meadow (viewBox 0 0 1200 220).
 *
 * Three soft hills, bushes, tufts and spots. All colours are CSS
 * variables, so the same drawing becomes a night meadow in dark mode.
 * Only `slice` scaling is used, so bushes never get squashed.
 *
 * @returns {string} SVG markup, decoration only
 */
export function drawMeadow() {
  const stop = (name, at) =>
    `<stop offset="${at}" style="stop-color:var(--${name})"/>`;
  const spots = SPOTS.map(([x, y, w, cls]) =>
    `<ellipse class="hill-${cls}" cx="${x}" cy="${y}" rx="${w}"
      ry="6"/>`).join("");
  return `<svg class="meadow-svg" viewBox="0 0 1200 220"
    preserveAspectRatio="xMidYMax slice" aria-hidden="true"
    focusable="false">
    <defs>
      <linearGradient id="hill-back" x1="0" y1="0" x2="0" y2="1">
        ${stop("hill-back-top", 0)}${stop("hill-back-bottom", 1)}
      </linearGradient>
      <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
        ${stop("hill-front-top", 0)}${stop("hill-front-bottom", 1)}
      </linearGradient>
    </defs>
    <path fill="url(#hill-back)" d="M0 122 C200 72 420 52 640 54
      C860 56 1050 82 1200 112 V220 H0 Z"/>
    ${drawBush(...BUSHES[0])}${drawBush(...BUSHES[1])}
    <path fill="url(#hill-front)" d="M0 152 C150 132 330 127 520 142
      C600 149 660 160 700 172 C780 156 980 148 1200 162 V220 H0 Z"/>
    <path class="hill-crest" d="M520 142 C640 152 740 188 790 220"/>
    ${spots}
    ${drawBush(...BUSHES[2])}${drawBush(...BUSHES[3])}
    ${TUFTS.map(([x, y]) => drawTuft(x, y)).join("")}
  </svg>`;
}
