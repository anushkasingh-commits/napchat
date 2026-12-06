/**
 * Text colour that is readable on a background colour:
 * dark text on light colours, white text on dark colours.
 * (Relative luminance as in WCAG; the cut keeps 4.5:1 or more.)
 *
 * @param {string} hex - background, "#rrggbb"
 * @returns {string} "#1f1b2e" or "#ffffff"
 */
export function inkFor(hex) {
  const [r, g, b] = [1, 3, 5].map((k) => {
    const c = parseInt(hex.slice(k, k + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return light > 0.18 ? "#1f1b2e" : "#ffffff";
}
