import { sessionSet } from "../util/sessionSet.js";

/**
 * Save the avatar of card number i for this tab only.
 *
 * @param {number} i - card position
 * @param {object} avatar - validated avatar
 */
export function saveAvatar(i, avatar) {
  sessionSet(`avatar.${i}`, JSON.stringify(avatar));
}
