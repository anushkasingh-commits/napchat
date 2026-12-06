/**
 * Read UI texts from a Markdown file.
 *
 * Every text is one list line: "- key: text".
 * All other lines (headings, notes) are ignored, so the file can
 * explain itself to translators.
 *
 * @param {string} markdown - content of content/<lang>/ui.md
 * @returns {Object<string, string>} { key: text }
 */
export function parseUiStrings(markdown) {
  const strings = {};
  const pattern = /^- ([a-zA-Z0-9_.-]+): (.*)$/;
  for (const line of markdown.split("\n")) {
    const match = line.trim().match(pattern);
    if (match) strings[match[1]] = match[2].trim();
  }
  return strings;
}
