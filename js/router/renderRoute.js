import { parseRoute } from "./parseRoute.js";
import { focusTarget } from "./focusTarget.js";
import { viewHome } from "../views/viewHome.js";
import { viewMethod } from "../views/viewMethod.js";
import { viewPage } from "../views/viewPage.js";
import { viewNotFound } from "../views/viewNotFound.js";

/** Remembers what is on screen, to avoid needless redraws. */
let current = "";

/**
 * Draw the page that fits the current address.
 *
 * If only the section changes (table of contents), we just jump there.
 *
 * @param {object} [options]
 * @param {boolean} [options.force=false] - redraw even if unchanged
 * @param {boolean} [options.focus=true] - move focus afterwards
 */
export async function renderRoute({ force = false, focus = true } = {}) {
  const route = parseRoute(window.location.hash);
  const key = `${route.view}/${route.id || ""}`;
  if (key === current && !force) {
    focusTarget(route.section);
    return;
  }
  current = key;
  let page;
  if (route.view === "home") page = await viewHome();
  else if (route.view === "method") page = await viewMethod(route.id);
  else if (route.view === "page") page = await viewPage(route.id);
  else page = viewNotFound();
  const main = document.getElementById("main");
  main.innerHTML = page.html;
  document.title = `${page.title} · napchat`;
  if (focus || route.section) focusTarget(route.section);
}
