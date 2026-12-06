/**
 * Turn a heading into an id for links, e.g. "Rôle cards!" → "role-cards".
 *
 * German umlauts become ae/oe/ue/ss, so ids stay readable.
 *
 * @param {string} text - heading text
 * @returns {string} id
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replaceAll("ä", "ae").replaceAll("ö", "oe")
    .replaceAll("ü", "ue").replaceAll("ß", "ss")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&[a-z0-9#]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
