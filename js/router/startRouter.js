import { renderRoute } from "./renderRoute.js";

/**
 * Start the page navigation.
 *
 * napchat is one page; the part after "#" says what to show.
 * This works on GitHub Pages, from a local copy and without a server
 * that knows about routes.
 */
export function startRouter() {
  window.addEventListener("hashchange", () => renderRoute());
  // First draw: do not steal focus from the skip link on page load,
  // unless the address points to a section.
  renderRoute({ focus: false });
}
