/**
 * Where a pointer is, in the cat's own coordinates (0–200).
 *
 * @param {SVGSVGElement} svg - the avatar drawing
 * @param {PointerEvent} event - pointer event
 * @returns {{x: number, y: number}}
 */
export function svgPoint(svg, event) {
  const point = new DOMPoint(event.clientX, event.clientY)
    .matrixTransform(svg.getScreenCTM().inverse());
  return { x: Math.round(point.x), y: Math.round(point.y) };
}
