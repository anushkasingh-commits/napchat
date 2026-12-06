/**
 * Switch between light (day) and dark (night) look.
 *
 * Sets data-theme on <html>; all colours follow via CSS variables.
 * The theme button shows its state with aria-pressed.
 *
 * @param {"light"|"dark"} theme
 */
export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.getElementById("theme-toggle");
  if (button) button.setAttribute("aria-pressed", String(theme === "dark"));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#121428" : "#fffdf7";
}
