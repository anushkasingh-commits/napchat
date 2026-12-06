import { inkFor } from "../util/inkFor.js";

/**
 * A group of colour chips (radio buttons that look like chips).
 * The chosen chip fills with its colour and shows a ✓.
 *
 * @param {string} name - field name
 * @param {string} legend - visible group label
 * @param {{id: string, value: string, label: string}[]} options
 * @param {string} value - chosen id
 * @returns {string} HTML
 */
export function fieldSwatches(name, legend, options, value) {
  const items = options.map((o) => `<label class="swatch"
      style="--swatch:${o.value};--swatch-ink:${inkFor(o.value)}">
      <input type="radio" name="${name}" value="${o.id}"
        ${o.id === value ? "checked" : ""}>
      <span class="swatch-dot" aria-hidden="true"></span>
      ${o.label}
      <span class="chip-check" aria-hidden="true">✓</span></label>`)
    .join("");
  return `<fieldset class="field swatches"><legend>${legend}</legend>` +
    `${items}</fieldset>`;
}
