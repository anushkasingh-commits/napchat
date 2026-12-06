import { readFileAs } from "../util/readFileAs.js";
import { validateConfig } from "../config/validateConfig.js";

/** Largest config file we read (3 MB, room for a background image). */
const MAX = 3_000_000;

/**
 * Read a setup file the person picked and check it.
 *
 * @param {File} file - picked .json file
 * @returns {Promise<object|null>} validated config, or null if the
 *   file is too big or not a napchat setup
 */
export async function importConfig(file) {
  if (!file || file.size > MAX) return null;
  try {
    const data = JSON.parse(await readFileAs(file, "text"));
    if (!data || data.napchat !== 1) return null;
    return validateConfig(data);
  } catch {
    return null;
  }
}
