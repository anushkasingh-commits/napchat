/**
 * Check a link address before we use it.
 *
 * Allowed: https, http, mailto, links inside the page (#...) and
 * relative paths. Everything else (e.g. "javascript:") becomes "#".
 *
 * @param {string} url - address from a Markdown link
 * @returns {string} the address, or "#" if it is not safe
 */
export function safeUrl(url) {
  const value = url.trim();
  const scheme = value.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  if (!scheme) return value;
  const allowed = ["http", "https", "mailto"];
  return allowed.includes(scheme[1].toLowerCase()) ? value : "#";
}
