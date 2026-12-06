import { encodeConfig } from "../config/encodeConfig.js";

/**
 * Make a link that loads this setup on another device.
 *
 * The setup sits after "#", so it is never sent to a server.
 *
 * @param {object} config - validated config
 * @returns {Promise<string>} full link
 */
export async function shareLink(config) {
  const base = window.location.href.split("#")[0];
  return `${base}#/load/${await encodeConfig(config)}`;
}
