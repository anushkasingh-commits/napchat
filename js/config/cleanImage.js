/** Largest background image we keep (about 1.5 MB as text). */
const MAX = 2_000_000;

/**
 * Accept only a real picture as background: a data URL of type
 * png, jpeg, webp or gif, with nothing but base64 characters.
 * This keeps the picture safe to use in CSS.
 *
 * @param {*} value - data URL or anything else
 * @returns {string} the data URL, or "" if not accepted
 */
export function cleanImage(value) {
  if (typeof value !== "string" || value.length > MAX) return "";
  const pattern = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
  return pattern.test(value) ? value : "";
}
