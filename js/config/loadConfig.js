import { state } from "../app/state.js";
import { storageGet } from "../util/storageGet.js";
import { validateConfig } from "./validateConfig.js";

/**
 * Get the current setup: from memory, else from this device.
 *
 * @returns {object|null} validated config, or null if there is none
 */
export function loadConfig() {
  if (state.config) return state.config;
  const saved = storageGet("config");
  if (!saved) return null;
  try {
    state.config = validateConfig(JSON.parse(saved));
    return state.config;
  } catch {
    return null;
  }
}
