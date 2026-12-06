/**
 * Save one value in localStorage (only on this device).
 *
 * @param {string} key - short name, e.g. "lang"
 * @param {string} value - text to save
 */
export function storageSet(key, value) {
  try {
    window.localStorage.setItem("napchat." + key, value);
  } catch {
    // Storage is blocked (e.g. private mode). The app still works,
    // it just forgets the choice after reload.
  }
}
