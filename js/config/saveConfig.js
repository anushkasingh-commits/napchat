import { state } from "../app/state.js";
import { storageSet } from "../util/storageSet.js";

/**
 * Remember the current setup: in memory and on this device only.
 *
 * @param {object} config - a validated config
 * @returns {boolean} false if the device storage is full (big image)
 */
export function saveConfig(config) {
  state.config = config;
  try {
    window.localStorage.setItem("napchat.config", JSON.stringify(config));
    return true;
  } catch {
    // Storage full or blocked: keep it in memory for this visit.
    storageSet("config-error", "1");
    return false;
  }
}
