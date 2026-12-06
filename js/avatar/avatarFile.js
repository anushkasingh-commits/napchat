/** Style properties that make the drawing look right on its own. */
const PROPS = ["fill", "stroke", "stroke-width", "stroke-linecap",
  "stroke-linejoin", "opacity", "fill-opacity"];

/**
 * Turn the avatar drawing on the page into a stand-alone SVG file:
 * the colours from the CSS are written into the drawing itself.
 *
 * @param {SVGSVGElement} svg - avatar drawing on the page
 * @returns {string} SVG file content
 */
export function avatarFile(svg) {
  const copy = svg.cloneNode(true);
  const from = [svg, ...svg.querySelectorAll("*")];
  const to = [copy, ...copy.querySelectorAll("*")];
  from.forEach((el, k) => {
    const style = window.getComputedStyle(el);
    PROPS.forEach((prop) => to[k].setAttribute(prop,
      style.getPropertyValue(prop)));
  });
  copy.querySelectorAll(".av-selected").forEach((el) => el.remove());
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", "400");
  copy.setAttribute("height", "400");
  ["style", "class", "aria-hidden", "focusable", "role"].forEach((a) =>
    copy.removeAttribute(a));
  return `<?xml version="1.0" encoding="UTF-8"?>\n${copy.outerHTML}`;
}
