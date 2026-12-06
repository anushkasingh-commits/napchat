import { sessionGet } from "../util/sessionGet.js";
import { validateAvatar } from "./validateAvatar.js";

/**
 * The avatar of card number i in this tab (or a fresh one).
 *
 * @param {number} i - card position
 * @returns {object} avatar
 */
export function loadAvatar(i) {
  let raw = null;
  try {
    raw = JSON.parse(sessionGet(`avatar.${i}`) || "null");
  } catch {
    raw = null;
  }
  return validateAvatar(raw, i);
}
