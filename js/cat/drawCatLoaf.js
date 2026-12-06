import { drawFace } from "./drawFace.js";

/** Outline of the lying "loaf" cat. */
const BODY = "M34 150 C16 128 20 92 46 76 L50 36 L80 56 C94 52 108 52 " +
  "120 57 L144 34 L148 74 C166 76 204 80 218 106 C230 128 216 150 190 " +
  "154 C140 160 76 160 34 150 Z";

/** Soft shadow along the bottom. */
const SHADE = "M40 140 C90 152 160 152 214 132 C214 144 204 152 190 " +
  "154 C140 160 76 160 40 148 Z";

/**
 * Draw a lying cat ("cat loaf"), viewBox 0 0 240 170.
 *
 * @param {string} mood - face mood, see drawEyes
 * @returns {string} SVG elements (without the <svg> tag)
 */
export function drawCatLoaf(mood) {
  return `
    <ellipse class="cat-tail cat-outline" cx="214" cy="144"
      rx="17" ry="12"/>
    <path class="cat-fur" d="${BODY}"/>
    <path class="cat-shade" d="${SHADE}"/>
    <path class="cat-outline cat-nofill" d="${BODY}"/>
    <path class="cat-ear" d="M55 45 L57 66 L74 59 Z"/>
    <path class="cat-ear" d="M139 44 L131 60 L144 67 Z"/>
    <path class="cat-chest" d="M70 134 Q100 144 130 132"/>
    ${drawFace(97, 98, mood)}`;
}
