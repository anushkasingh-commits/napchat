/**
 * A group of radio buttons with a legend.
 *
 * @param {string} name - group name
 * @param {string} legend - group label
 * @param {{value: string, label: string}[]} options - choices
 * @param {string} value - selected value
 * @returns {string} HTML
 */
export function fieldRadios(name, legend, options, value) {
  const items = options.map((o) => `<label class="radio">
      <input type="radio" name="${name}" value="${o.value}"
        ${o.value === value ? "checked" : ""}> ${o.label}
      <span class="chip-check" aria-hidden="true">✓</span></label>`)
    .join("");
  return `<fieldset class="field radios"><legend>${legend}</legend>` +
    `${items}</fieldset>`;
}
