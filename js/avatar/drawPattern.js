import { CAT_BODY } from "../cat/catBody.js";

/** Shapes of each pattern, in cat coordinates (viewBox 0 0 200 200). */
const SHAPES = {
  none: "",
  spots: `<g class="av-shade"><circle cx="66" cy="132" r="13"/>
    <circle cx="140" cy="150" r="10"/><circle cx="128" cy="66" r="11"/>
    <circle cx="86" cy="170" r="8"/></g>`,
  stripes: `<g class="av-shade"><path d="M90 50 L94 70 L98 50 Z
    M102 50 L106 70 L110 50 Z M36 120 L62 126 L36 132 Z
    M36 144 L60 148 L38 156 Z M164 120 L138 126 L164 132 Z
    M164 144 L140 148 L162 156 Z"/></g>`,
  socks: `<g class="av-light"><ellipse cx="80" cy="182" rx="18" ry="12"/>
    <ellipse cx="120" cy="182" rx="18" ry="12"/></g>`,
  patch: `<g class="av-light"><ellipse cx="100" cy="152" rx="30" ry="30"/>
    <ellipse cx="100" cy="108" rx="24" ry="16"/></g>`,
};

/**
 * Draw a fur pattern, cut to the shape of the cat.
 *
 * @param {string} pattern - id from PATTERNS
 * @param {string} id - unique id for the clip path
 * @returns {string} SVG elements ("" for no pattern)
 */
export function drawPattern(pattern, id) {
  const shape = SHAPES[pattern] || "";
  if (!shape) return "";
  return `<clipPath id="${id}"><path d="${CAT_BODY}"/></clipPath>
    <g clip-path="url(#${id})">${shape}</g>`;
}
