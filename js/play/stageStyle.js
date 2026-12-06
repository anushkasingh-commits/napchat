/**
 * Class and style for the play stage, from the chosen look.
 *
 * An uploaded image is a checked data URL (config/cleanImage.js),
 * so it is safe to put into the style attribute.
 *
 * @param {object} look - config.look
 * @returns {string} attributes: class="..." style="..."
 */
export function stageStyle(look) {
  const bg = look.background === "image" && !look.image
    ? "meadow" : look.background;
  const style = bg === "image"
    ? ` style="background-image:url('${look.image}')"` : "";
  return `class="stage stage--${bg}"${style}`;
}
