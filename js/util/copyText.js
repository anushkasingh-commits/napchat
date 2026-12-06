/**
 * Copy text to the clipboard.
 *
 * Uses the modern clipboard; if the browser does not allow it,
 * falls back to a hidden text field.
 *
 * @param {string} text - text to copy
 * @returns {Promise<boolean>} true if it worked
 */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  }
}
