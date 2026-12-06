/**
 * Read a file the person picked (only on this device).
 *
 * @param {File} file - picked file
 * @param {"text"|"dataUrl"} kind - read as text or as data URL (images)
 * @returns {Promise<string>} file content
 */
export function readFileAs(file, kind) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    if (kind === "dataUrl") reader.readAsDataURL(file);
    else reader.readAsText(file);
  });
}
