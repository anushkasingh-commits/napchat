/**
 * Accept only http(s) addresses for the AI connection.
 *
 * @param {*} value - typed or imported address
 * @returns {string} the address without trailing "/", or ""
 */
export function cleanUrl(value) {
  if (typeof value !== "string") return "";
  const url = value.trim().slice(0, 300);
  if (!/^https?:\/\/[^\s"'<>]+$/.test(url)) return "";
  return url.replace(/\/+$/, "");
}
