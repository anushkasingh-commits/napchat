/**
 * Read a value that lives only as long as this browser tab
 * (sessionStorage). Used for chats and avatars: closing the tab
 * deletes them – good for shared workshop devices.
 *
 * @param {string} key - name without the "napchat." prefix
 * @returns {string|null} saved text, or null
 */
export function sessionGet(key) {
  try {
    return window.sessionStorage.getItem("napchat." + key);
  } catch {
    return null;
  }
}
