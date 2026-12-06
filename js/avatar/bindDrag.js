import { clampNumber } from "../util/clampNumber.js";
import { svgPoint } from "./svgPoint.js";

/**
 * Drag extras with mouse, pen or finger. The pointer is captured by
 * the stage, so the drag keeps working while the drawing is redrawn.
 *
 * @param {HTMLElement} stage - box around the avatar drawing
 * @param {Function} getAvatar - returns the current avatar
 * @param {Function} onPick - called with the item number on press
 * @param {Function} onDrop - called when the drag ends
 */
export function bindDrag(stage, getAvatar, onPick, onDrop) {
  let dragging = -1;
  stage.addEventListener("pointerdown", (event) => {
    const el = event.target.closest(".av-item");
    if (!el) return;
    dragging = Number(el.dataset.item);
    stage.setPointerCapture(event.pointerId);
    onPick(dragging);
  });
  stage.addEventListener("pointermove", (event) => {
    if (dragging < 0) return;
    const item = getAvatar().items[dragging];
    const p = svgPoint(stage.querySelector("svg"), event);
    item.x = clampNumber(p.x, 0, 200, item.x);
    item.y = clampNumber(p.y, 0, 200, item.y);
    stage.querySelector(`[data-item="${dragging}"]`)?.setAttribute(
      "transform", `translate(${item.x} ${item.y}) scale(${item.size})`);
  });
  const end = () => {
    if (dragging < 0) return;
    dragging = -1;
    onDrop();
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
}
