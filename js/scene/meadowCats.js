/**
 * The cats that live on the meadow in the footer.
 *
 * fur: CSS class for the fur colour (see scss/_cats.scss).
 * day: how they walk (seconds per walk, start position in %).
 * night: where and how they sleep.
 */
export const MEADOW_CATS = [
  { name: "Mochi", fur: "fur-cream", dur: 38, start: 0,
    night: { left: 8, pose: "loaf" } },
  { name: "Bao", fur: "fur-grey", dur: 52, start: 30,
    night: { left: 40, pose: "loaf" } },
  { name: "Nori", fur: "fur-ginger", dur: 44, start: 60,
    night: { left: 47, pose: "loaf" } },
  { name: "Kiki", fur: "fur-dusk", dur: 60, start: 85,
    night: { left: 78, pose: "sit" } },
];
