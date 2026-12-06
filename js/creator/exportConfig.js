import { downloadFile } from "../util/downloadFile.js";
import { slugify } from "../markdown/slugify.js";

/**
 * Download the setup as a .json file (without any API key – the
 * config never contains one).
 *
 * @param {object} config - validated config
 */
export function exportConfig(config) {
  const name = slugify(config.title) || "setup";
  downloadFile(`napchat-${name}.json`, JSON.stringify(config, null, 2));
}
