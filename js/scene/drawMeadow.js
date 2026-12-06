import { drawBush } from "./drawBush.js";
import { drawTuft } from "./drawTuft.js";

/** Bushes: [x, y, size]. */
const BUSHES = [[180, 112, 1.1], [1880, 118, 1.5], [520, 190, 0.9],
  [1620, 198, 0.9]];

/** Grass tufts: [x, y]. */
const TUFTS = [[340, 118], [860, 94], [1260, 168], [1460, 122],
  [1760, 150], [100, 198], [1060, 206], [700, 202]];

/** Light and dark spots on the grass: [x, y, width, class]. */
const SPOTS = [[430, 114, 60, "patch"], [1160, 80, 70, "patch"],
  [1680, 136, 80, "patch"], [930, 178, 60, "patch"],
  [540, 148, 54, "shade"], [1460, 178, 60, "shade"],
  [1910, 202, 50, "shade"]];

/**
 * Draw the rolling hills of the footer meadow (viewBox 0 0 2000 220).
 *
 * Three soft hills, bushes, tufts and spots. All colours are CSS
 * variables, so the same drawing becomes a night meadow in dark mode.
 * The drawing is very wide, so on normal screens only the sides are
 * cut (slice), never the tops of the hills. Bushes never get squashed.
 *
 * @returns {string} SVG markup, decoration only
 */
export function drawMeadow() {
  const stop = (name, at) =>
    `<stop offset="${at}" style="stop-color:var(--${name})"/>`;
  const spots = SPOTS.map(([x, y, w, cls]) =>
    `<ellipse class="hill-${cls}" cx="${x}" cy="${y}" rx="${w}"
      ry="6"/>`).join("");
  return `<svg class="meadow-svg" viewBox="0 0 2000 220"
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
    <path fill="url(#hill-back)" d="M0 124 C320 70 700 50 1060 54
      C1420 58 1740 84 2000 116 V220 H0 Z"/>
    ${drawBush(...BUSHES[0])}${drawBush(...BUSHES[1])}
    <path fill="url(#hill-front)" d="M0 152 C250 130 550 126 860 142
      C1000 149 1100 160 1160 172 C1300 154 1640 146 2000 162 V220 H0 Z"/>
    <path class="hill-crest" d="M860 142 C1060 152 1230 188 1310 220"/>
    ${spots}
    ${drawBush(...BUSHES[2])}${drawBush(...BUSHES[3])}
    ${TUFTS.map(([x, y]) => drawTuft(x, y)).join("")}
  </svg>`;
}
