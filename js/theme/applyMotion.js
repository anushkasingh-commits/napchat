/**
 * Pause or play all decorative animations (clouds, cats, stars).
 *
 * WCAG 2.2.2: things that move on their own must be pausable.
 *
 * @param {boolean} paused - true stops the animations
 */
export function applyMotion(paused) {
  document.documentElement.classList.toggle("motion-paused", paused);
  const button = document.getElementById("motion-toggle");
  if (button) button.setAttribute("aria-pressed", String(paused));
}
