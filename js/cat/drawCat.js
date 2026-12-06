import { drawCatSit } from "./drawCatSit.js";
import { drawCatLoaf } from "./drawCatLoaf.js";

/**
 * Draw a complete napchat cat as an SVG.
 *
 * Colours come from CSS variables (--fur, --line, ...), so one drawing
 * works for every fur colour and for light and dark mode.
 * The SVG is hidden from screen readers: the button around it carries
 * the name.
 *
 * @param {object} options
 * @param {"sit"|"wave"|"loaf"} [options.pose="sit"] - body pose
 * @param {string} [options.mood="happy"] - face mood, see drawEyes
 * @returns {string} SVG markup
 */
export function drawCat({ pose = "sit", mood = "happy" } = {}) {
  const loaf = pose === "loaf";
  const box = loaf ? "0 0 240 170" : "0 0 200 200";
  const body = loaf ? drawCatLoaf(mood) : drawCatSit(mood, pose === "wave");
  return `<svg class="cat-svg" viewBox="${box}" aria-hidden="true"
    focusable="false">${body}</svg>`;
}
