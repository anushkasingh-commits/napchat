/**
 * Split a table row "| a | b |" into its cells ["a", "b"].
 *
 * @param {string} line - one table line
 * @returns {string[]} cell texts
 */
export function splitRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}
