import { sessionGet } from "../util/sessionGet.js";

/**
 * Did the group of card number i already design an avatar in this tab?
 *
 * @param {number} i - card position
 * @returns {boolean}
 */
export function hasAvatar(i) {
  return sessionGet(`avatar.${i}`) !== null;
}
