import { validateConfig } from "./validateConfig.js";

/**
 * Unpack a config from a link (the opposite of encodeConfig).
 *
 * @param {string} text - packed text from the address
 * @returns {Promise<object|null>} validated config, or null if broken
 */
export async function decodeConfig(text) {
  try {
    const base64 = text.slice(1).replaceAll("-", "+").replaceAll("_", "/");
    const binary = atob(base64);
    let bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    if (text[0] === "z") {
      const stream = new Blob([bytes]).stream()
        .pipeThrough(new DecompressionStream("deflate-raw"));
      bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    }
    return validateConfig(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}
