/**
 * After a page change: move keyboard focus and scroll.
 *
 * Focus goes to the section (if the address names one) or to the
 * page title, so screen reader users hear where they are (WCAG 2.4.3).
 *
 * @param {string} [section] - id of a heading or section
 */
export function focusTarget(section) {
  const target =
    (section && document.getElementById(section)) ||
    document.getElementById("page-title") ||
    document.querySelector("#main h1");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  // A section is scrolled into view; a new page starts at the very top,
  // so the header and the "back" link stay visible.
  if (section && target.id === section) {
    target.scrollIntoView({ block: "start" });
  } else {
    window.scrollTo(0, 0);
  }
}
