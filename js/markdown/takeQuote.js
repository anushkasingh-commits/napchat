/**
 * Read a quote block: all following lines that start with ">".
 *
 * The inside is rendered again as Markdown (it can hold lists etc.).
 *
 * @param {string[]} lines - all lines
 * @param {number} start - first ">" line
 * @param {Function} renderBlocks - the block renderer (for the inside)
 * @param {object} ctx - render context (headings, last label)
 * @returns {{html: string, next: number}}
 */
export function takeQuote(lines, start, renderBlocks, ctx) {
  const inner = [];
  let i = start;
  while (i < lines.length && /^>/.test(lines[i])) {
    inner.push(lines[i].replace(/^>\s?/, ""));
    i += 1;
  }
  const html = `<blockquote>${renderBlocks(inner, ctx)}</blockquote>`;
  return { html, next: i };
}
