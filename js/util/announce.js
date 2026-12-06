/**
 * Tell screen readers about a change, without moving the focus.
 *
 * Writes the text into the polite live region (#announcer in index.html).
 *
 * @param {string} text - short message, e.g. "Mochi jumps."
 */
export function announce(text) {
  const region = document.getElementById("announcer");
  if (!region) return;
  // Empty first, so the same message is announced again.
  region.textContent = "";
  window.setTimeout(() => {
    region.textContent = text;
  }, 50);
}
