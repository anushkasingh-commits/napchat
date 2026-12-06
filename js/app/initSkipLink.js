/**
 * Make the "Skip to content" link work with the "#" navigation.
 *
 * A normal "#main" link would change the route, so we move the focus
 * ourselves (WCAG 2.4.1: bypass blocks).
 */
export function initSkipLink() {
  const link = document.querySelector(".skip-link");
  const main = document.getElementById("main");
  if (!link || !main) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });
}
