/**
 * Draw the jellyqda jellyfish (the original jellyqda logo shape).
 *
 * The gradient needs an id that is unique on the page, so callers
 * pass one. Colours: violet → sky blue, white face, like jellyqda.
 *
 * @param {string} [id="jq-body"] - unique id for the gradient
 * @returns {string} SVG markup, hidden from screen readers
 */
export function drawJelly(id = "jq-body") {
  return `<svg class="jelly-svg" viewBox="14 14 36 38" aria-hidden="true"
    focusable="false">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a78bfa"/>
        <stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path d="M16 32c0-9 7-16 16-16s16 7 16 16c0 2-1.5 3-3 3H19
      c-1.5 0-3-1-3-3z" fill="url(#${id})"/>
    <path d="M22 37c0 6-3 8-3 12M28 37c0 6 2 8 0 13M36 37c0 6-2 8 0 13
      M42 37c0 6 3 8 3 12" stroke="url(#${id})" stroke-width="3"
      fill="none" stroke-linecap="round"/>
    <circle cx="27" cy="27" r="2.3" fill="#fff"/>
    <circle cx="37" cy="27" r="2.3" fill="#fff"/>
    <path d="M29.5 30.5q2.5 2 5 0" stroke="#fff" stroke-width="1.6"
      fill="none" stroke-linecap="round"/>
  </svg>`;
}
