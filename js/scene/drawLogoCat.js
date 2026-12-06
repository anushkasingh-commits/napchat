/**
 * Draw the "h" of the napchat logo as a little cat.
 *
 * The cat's body is the stem of the "h", its tail forms the arch.
 * Shape and colours follow the jellyqda jellyfish: a round bell for
 * the head, white eyes and smile, the violet-to-sky-blue gradient.
 * viewBox 0 0 32 48, the letter sits on the bottom edge (baseline).
 *
 * @returns {string} SVG markup, hidden from screen readers (the logo
 *   link carries the name "napchat")
 */
export function drawLogoCat() {
  return `<svg class="logo-cat" viewBox="0 0 32 48" aria-hidden="true"
    focusable="false">
    <defs>
      <linearGradient id="napchat-fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a78bfa"/>
        <stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path class="logo-cat-tail" d="M13 25.5 C16.5 18.5 28 18 28 27.5
      V45"/>
    <path class="logo-cat-fur" d="M3 7.6 L2.6 0.8 L7.4 4.6
      C8.5 4.2 9.5 4.2 10.6 4.6 L15.4 0.8 L15 7.6
      C16.4 9.6 17 12 17 14.6 C17 16 16.2 16.6 14.8 16.6 H14.2
      V43.4 A3.1 3.1 0 0 1 11.1 46.5 H6.9 A3.1 3.1 0 0 1 3.8 43.4
      V16.6 H3.2 C1.8 16.6 1 16 1 14.6 C1 12 1.6 9.6 3 7.6 Z"/>
    <path class="logo-cat-ear" d="M3.9 7 L3.7 3.2 L6.2 5.2 Z
      M14.1 7 L14.3 3.2 L11.8 5.2 Z"/>
    <circle class="logo-cat-face" cx="6.4" cy="11" r="1.5"/>
    <circle class="logo-cat-face" cx="11.6" cy="11" r="1.5"/>
    <path class="logo-cat-smile" d="M7.6 13.6 Q9 14.8 10.4 13.6"/>
  </svg>`;
}
