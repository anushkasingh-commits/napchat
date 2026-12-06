import { parseRoute } from "./parseRoute.js";
import { focusTarget } from "./focusTarget.js";
import { pickView } from "./pickView.js";

/** Remembers what is on screen, to avoid needless redraws. */
let current = "";

/**
 * Draw the page that fits the current address.
 *
 * If only the section changes (table of contents), we just jump there.
 * Pages with buttons or forms bring a `bind` function that makes
 * them work once they are on screen.
 *
 * @param {object} [options]
 * @param {boolean} [options.force=false] - redraw even if unchanged
 * @param {boolean} [options.focus=true] - move focus afterwards
 */
export async function renderRoute({ force = false, focus = true } = {}) {
  const route = parseRoute(window.location.hash);
  const key = `${route.view}/${route.id || ""}/${route.edit ? 1 : 0}`;
  if (key === current && !force) {
    focusTarget(route.section);
    return;
  }
  current = key;
  const page = await pickView(route);
  const main = document.getElementById("main");
  main.innerHTML = page.html;
  document.title = `${page.title} · napchat`;
  if (focus || route.section) focusTarget(route.section);
  page.bind?.();
}
