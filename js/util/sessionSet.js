/**
 * Save a value only for this browser tab (sessionStorage).
 *
 * @param {string} key - name without the "napchat." prefix
 * @param {string|null} value - text to save; null deletes it
 * @returns {boolean} false if the browser refused (full or blocked)
 */
export function sessionSet(key, value) {
  try {
    if (value === null) window.sessionStorage.removeItem("napchat." + key);
    else window.sessionStorage.setItem("napchat." + key, value);
    return true;
  } catch {
    return false;
  }
}
