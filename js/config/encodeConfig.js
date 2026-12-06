/**
 * Pack a config into a short text for a link (after "#/load/").
 *
 * The uploaded background image is left out (too big for a link).
 * The text is compressed if the browser can ("z…"), else plain ("j…").
 * Because it stays after "#", it is never sent to any server.
 *
 * @param {object} config - validated config
 * @returns {Promise<string>} packed text, safe for links
 */
export async function encodeConfig(config) {
  const small = { ...config, look: { ...config.look, image: "" } };
  let bytes = new TextEncoder().encode(JSON.stringify(small));
  let prefix = "j";
  if (window.CompressionStream) {
    const stream = new Blob([bytes]).stream()
      .pipeThrough(new CompressionStream("deflate-raw"));
    bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    prefix = "z";
  }
  let binary = "";
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  const base64 = btoa(binary).replaceAll("+", "-").replaceAll("/", "_")
    .replace(/=+$/, "");
  return prefix + base64;
}
