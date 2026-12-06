/**
 * Split a Markdown file into its info block and its text.
 *
 * The info block ("front matter") sits between two "---" lines at the
 * top, one "key: value" per line, e.g. "duration: 75 minutes".
 *
 * @param {string} markdown - whole file
 * @returns {{meta: Object<string,string>, body: string}}
 */
export function parseFrontMatter(markdown) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) return { meta: {}, body: text };
  const end = text.indexOf("\n---", 4);
  if (end === -1) return { meta: {}, body: text };
  const meta = {};
  for (const line of text.slice(4, end).split("\n")) {
    const match = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (match) meta[match[1]] = match[2].replace(/^"|"$/g, "");
  }
  return { meta, body: text.slice(end + 4).replace(/^\n/, "") };
}
