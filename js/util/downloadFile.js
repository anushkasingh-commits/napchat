/**
 * Save text as a file on the device (no server involved).
 *
 * @param {string} name - file name, e.g. "napchat-setup.json"
 * @param {string} text - file content
 * @param {string} [type="application/json"] - file type
 */
export function downloadFile(name, text, type = "application/json") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
