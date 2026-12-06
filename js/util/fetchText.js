/**
 * Load a text file that belongs to napchat (same website).
 *
 * Only relative paths are used, so napchat never contacts other servers.
 *
 * @param {string} path - relative path, e.g. "content/en/ui.md"
 * @returns {Promise<string|null>} file text, or null if missing
 */
export async function fetchText(path) {
  try {
    const response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}
