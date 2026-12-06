/**
 * Make text safe to put into HTML.
 *
 * Turns <, >, &, " and ' into harmless entities, so text from files
 * or imports can never run as code (protection against XSS).
 *
 * @param {string} text - any text
 * @returns {string} safe text
 */
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
