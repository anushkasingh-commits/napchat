import { clampNumber } from "../util/clampNumber.js";

/**
 * Change one extra: move it, make it bigger or smaller.
 *
 * @param {object} item - avatar item (changed in place)
 * @param {string} action - left, right, up, down, bigger, smaller
 * @param {number} [step=4] - how far to move (cat units)
 */
export function moveItem(item, action, step = 4) {
  const moves = { left: [-step, 0], right: [step, 0], up: [0, -step],
    down: [0, step] };
  if (moves[action]) {
    item.x = clampNumber(item.x + moves[action][0], 0, 200, item.x);
    item.y = clampNumber(item.y + moves[action][1], 0, 200, item.y);
  }
  const grow = { bigger: 0.1, smaller: -0.1 }[action];
  if (grow) {
    item.size = clampNumber(Math.round((item.size + grow) * 10) / 10,
      0.5, 2, item.size);
  }
}
