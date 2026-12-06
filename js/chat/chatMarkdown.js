import { t } from "../i18n/t.js";

/**
 * The chat as a Markdown text, for saving.
 *
 * @param {object} config - setup (title)
 * @param {object[]} messages - chat messages
 * @param {{user: string, bot: string}} names - who is who
 * @returns {string} Markdown
 */
export function chatMarkdown(config, messages, names) {
  const date = new Date().toLocaleDateString(document.documentElement.lang);
  const lines = messages.map((m) =>
    `**${m.role === "assistant" ? names.bot : names.user}:** ` +
    m.text.replace(/\n/g, "  \n"));
  return `# ${t("chat.title", { name: names.bot })}\n\n` +
    `${config.title ? `*${config.title}* · ` : ""}${date} · napchat\n\n` +
    lines.join("\n\n") + "\n";
}
