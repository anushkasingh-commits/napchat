/**
 * Draw one fluffy cloud (viewBox 0 0 110 60).
 *
 * @returns {string} SVG markup, hidden from screen readers
 */
export function drawCloud() {
  return `<svg class="cloud-svg" viewBox="0 0 110 60" aria-hidden="true"
    focusable="false"><path class="cloud-shape" d="M20 52 C4 52 4 30 22
    29 C23 12 46 7 55 21 C63 5 93 10 90 30 C108 30 108 52 92 52 Z"/>
    </svg>`;
}
