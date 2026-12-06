/**
 * Skip an HTML comment "<!-- ... -->" (notes for translators).
 *
 * @param {string[]} lines - all lines
 * @param {number} start - line where the comment starts
 * @returns {number} index of the first line after the comment
 */
export function skipComment(lines, start) {
  let i = start;
  while (i < lines.length && !lines[i].includes("-->")) i += 1;
  return i + 1;
}
