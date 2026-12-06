import { drawFace } from "./drawFace.js";

/** Outline of the sitting cat (head and body are one round shape). */
const BODY = "M44 176 C30 140 34 98 50 72 L54 30 L86 52 C100 47 114 47 " +
  "126 52 L150 28 L154 72 C170 100 172 146 160 176 C128 188 74 188 44 " +
  "176 Z";

/** Soft shadow on the lower right side. */
const SHADE = "M150 118 C160 145 158 168 152 178 C136 183 120 185 104 " +
  "185 C128 176 146 150 150 118 Z";

/**
 * Draw a sitting cat, seen from the front (viewBox 0 0 200 200).
 *
 * @param {string} mood - face mood, see drawEyes
 * @param {boolean} [wave=false] - raise one paw to say hello
 * @returns {string} SVG elements (without the <svg> tag)
 */
export function drawCatSit(mood, wave = false) {
  const paw = wave
    ? `<ellipse class="cat-fur cat-outline" cx="152" cy="112"
        rx="13" ry="16"/>
       <circle class="cat-ear" cx="152" cy="116" r="5"/>
       <circle class="cat-ear" cx="145" cy="105" r="2.4"/>
       <circle class="cat-ear" cx="152" cy="102" r="2.4"/>
       <circle class="cat-ear" cx="159" cy="105" r="2.4"/>`
    : "";
  return `
    <ellipse class="cat-tail cat-outline" cx="172" cy="160"
      rx="17" ry="14"/>
    <path class="cat-fur" d="${BODY}"/>
    <path class="cat-shade" d="${SHADE}"/>
    <path class="cat-outline cat-nofill" d="${BODY}"/>
    <path class="cat-ear" d="M59 41 L61 61 L78 54 Z"/>
    <path class="cat-ear" d="M145 40 L136 55 L150 62 Z"/>
    <path class="cat-line" d="M80 148 Q78 165 82 180"/>
    <path class="cat-line" d="M120 148 Q122 165 118 180"/>
    <path class="cat-chest" d="M90 126 Q100 134 110 126"/>
    ${drawFace(100, 98, mood)}
    ${paw}`;
}
