/**
 * Read one saved value from localStorage.
 *
 * All keys get the prefix "napchat." so napchat never touches data of
 * other sites. If the browser blocks storage, we simply return null.
 *
 * @param {string} key - short name, e.g. "lang"
 * @returns {string|null} the saved text or null
 */
export function storageGet(key) {
  try {
    return window.localStorage.getItem("napchat." + key);
  } catch {
    return null;
  }
}
