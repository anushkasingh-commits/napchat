/**
 * Stop all meadow cats where they are right now (pause button).
 * A walk is a CSS transition, so we pin the current position.
 */
export function freezeWalkers() {
  for (const walker of document.querySelectorAll(".walker")) {
    const box = walker.parentElement.getBoundingClientRect();
    const left = walker.getBoundingClientRect().left - box.left;
    walker.style.transitionDuration = "0ms";
    walker.style.left = `${(left / box.width * 100).toFixed(1)}%`;
    walker.classList.remove("is-walking", "is-sprinting");
  }
}
