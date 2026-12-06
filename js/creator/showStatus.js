import { announce } from "../util/announce.js";

/**
 * Show a short message under the creator and tell screen readers.
 *
 * @param {string} text - message, e.g. "Saved on this device."
 */
export function showStatus(text) {
  const box = document.getElementById("creator-status");
  if (box) box.textContent = text;
  announce(text);
}
