import { escapeHtml } from "./escapeHtml.js";

/**
 * Read a code block between ``` lines.
 *
 * Used e.g. for system prompts that people copy.
 *
 * @param {string[]} lines - all lines
 * @param {number} start - index of the opening ```
 * @returns {{html: string, next: number}} HTML and the next line index
 */
export function takeFence(lines, start) {
  const code = [];
  let i = start + 1;
  while (i < lines.length && !/^```/.test(lines[i])) {
    code.push(lines[i]);
    i += 1;
  }
  const body = escapeHtml(code.join("\n"));
  const html = `<pre tabindex="0"><code>${body}</code></pre>`;
  return { html, next: i + 1 };
}
