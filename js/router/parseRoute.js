/**
 * Read the address part after "#" and find out what to show.
 *
 * Examples:
 *   ""                         → { view: "home" }
 *   "#/methods"                → { view: "home", section: "methods" }
 *   "#/method/speed-dating"    → { view: "method", id: "speed-dating" }
 *   "#/method/x/schedule"      → … plus section: "schedule"
 *   "#/page/privacy"           → { view: "page", id: "privacy" }
 *
 * @param {string} hash - location.hash
 * @returns {{view: string, id?: string, section?: string}}
 */
export function parseRoute(hash) {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [first, id, section] = parts.map(decodeURIComponent);
  if (!first) return { view: "home" };
  if (first === "methods") return { view: "home", section: "methods" };
  if (first === "method" && id) return { view: "method", id, section };
  if (first === "page" && id) return { view: "page", id, section };
  return { view: "missing" };
}
