/**
 * Draw the napchat jellyfish (a little hello to jellyqda).
 *
 * viewBox 0 0 60 90. Colours come from CSS (.jelly-*), at night it glows.
 *
 * @returns {string} SVG markup, hidden from screen readers
 */
export function drawJelly() {
  return `<svg class="jelly-svg" viewBox="0 0 60 90" aria-hidden="true"
    focusable="false">
    <path class="jelly-tentacle" d="M18 38 C13 52 23 60 16 76
      M27 39 C24 54 32 64 27 84 M36 39 C40 54 31 64 36 82
      M44 38 C49 52 39 60 45 74"/>
    <path class="jelly-bell" d="M8 35 C8 14 21 4 30 4 C39 4 52 14 52 35
      C46 39 41 35 37 39 C33 35 27 35 23 39 C19 35 14 39 8 35 Z"/>
    <circle class="jelly-face" cx="24" cy="24" r="2"/>
    <circle class="jelly-face" cx="36" cy="24" r="2"/>
    <path class="jelly-smile" d="M26 29 Q30 32 34 29"/>
  </svg>`;
}
