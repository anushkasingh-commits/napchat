/**
 * A labelled checkbox (switch on / off).
 *
 * @param {string} id - id and name
 * @param {string} label - visible label
 * @param {boolean} checked - current state
 * @returns {string} HTML
 */
export function fieldCheck(id, label, checked) {
  return `<div class="field field--check">
    <input id="${id}" name="${id}" type="checkbox"
      ${checked ? "checked" : ""}>
    <label for="${id}">${label}</label></div>`;
}
