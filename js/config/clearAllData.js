import { state } from "../app/state.js";

/**
 * Delete everything napchat saved on this device: setup, settings
 * and session data. Important for shared workshop devices.
 */
export function clearAllData() {
  for (const store of [window.localStorage, window.sessionStorage]) {
    try {
      Object.keys(store)
        .filter((key) => key.startsWith("napchat."))
        .forEach((key) => store.removeItem(key));
    } catch {
      // Storage blocked: nothing saved, nothing to delete.
    }
  }
  state.config = null;
}
