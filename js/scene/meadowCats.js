/**
 * The cats that live on the meadow in the footer.
 *
 * fur: CSS class for the fur colour (see scss/_cats.scss).
 * start: where the cat starts its day, in % of the meadow width.
 * night: where and how they sleep.
 */
export const MEADOW_CATS = [
  { name: "Mochi", fur: "fur-cream", start: 0,
    night: { left: 8, pose: "loaf" } },
  { name: "Bao", fur: "fur-grey", start: 30,
    night: { left: 40, pose: "loaf" } },
  { name: "Nori", fur: "fur-ginger", start: 60,
    night: { left: 47, pose: "loaf" } },
  { name: "Kiki", fur: "fur-dusk", start: 85,
    night: { left: 78, pose: "sit" } },
];
