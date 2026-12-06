import { sessionGet } from "../util/sessionGet.js";

/**
 * The API key typed in on this device – kept only for this tab and
 * never part of a setup, an export or a link.
 *
 * @returns {string} key, or ""
 */
export function getApiKey() {
  return sessionGet("apikey") || "";
}
