/**
 * Things the groups can put on their cat and drag around.
 *
 * Each shape is drawn around (0, 0); x / y is where it starts on the
 * cat (viewBox 0 0 200 200). "back": drawn behind the cat.
 * Labels: UI keys "avatar.item.<id>". Lines use the class av-line.
 */
const L = 'class="av-line"';

export const ITEMS = [
  { id: "tophat", x: 100, y: 38, svg: `
    <rect x="-24" y="-34" width="48" height="36" rx="4" fill="#3b2a75"
      ${L}/>
    <rect x="-24" y="-8" width="48" height="7" fill="#ff7eb6"/>
    <rect x="-40" y="0" width="80" height="9" rx="4.5" fill="#3b2a75"
      ${L}/>` },
  { id: "beanie", x: 100, y: 44, svg: `
    <path d="M-42 8 C-42 -30 42 -30 42 8 Z" fill="#ff9f43" ${L}/>
    <rect x="-46" y="2" width="92" height="12" rx="6" fill="#ffd166"
      ${L}/>
    <circle cx="0" cy="-26" r="9" fill="#ffd166" ${L}/>` },
  { id: "crown", x: 100, y: 36, svg: `
    <path d="M-30 12 L-34 -18 L-16 -2 L0 -24 L16 -2 L34 -18 L30 12 Z"
      fill="#ffd34d" ${L}/>
    <circle cx="0" cy="2" r="4" fill="#ff5c8a"/>` },
  { id: "bow", x: 132, y: 50, svg: `
    <path d="M0 0 L-22 -14 L-22 14 Z M0 0 L22 -14 L22 14 Z"
      fill="#ff7eb6" ${L}/>
    <circle cx="0" cy="0" r="6" fill="#ff4f97" ${L}/>` },
  { id: "flower", x: 66, y: 50, svg: `
    <g fill="#ffb3d1" ${L}>
      <circle cx="0" cy="-10" r="8"/><circle cx="10" cy="-2" r="8"/>
      <circle cx="6" cy="10" r="8"/><circle cx="-6" cy="10" r="8"/>
      <circle cx="-10" cy="-2" r="8"/></g>
    <circle cx="0" cy="1" r="6" fill="#ffd34d" ${L}/>` },
  { id: "glasses", x: 100, y: 92, svg: `
    <g fill="rgba(255,255,255,0.25)" ${L}>
      <circle cx="-21" cy="0" r="14"/><circle cx="21" cy="0" r="14"/>
    </g>
    <path d="M-7 -2 Q0 -7 7 -2" fill="none" ${L}/>` },
  { id: "heartglasses", x: 100, y: 92, svg: `
    <g fill="#ff5c8a" ${L}>
      <path d="M-21 12 L-35 -2 A8 8 0 0 1 -21 -10 A8 8 0 0 1 -7 -2 Z"/>
      <path d="M21 12 L7 -2 A8 8 0 0 1 21 -10 A8 8 0 0 1 35 -2 Z"/>
    </g>
    <path d="M-7 -2 L7 -2" ${L}/>` },
  { id: "hearingaid", x: 56, y: 76, svg: `
    <path d="M4 -12 C14 -12 14 6 4 10 L0 14 C-6 14 -8 8 -4 4
      C2 0 -4 -12 4 -12 Z" fill="#8ad1ff" ${L}/>
    <circle cx="5" cy="-2" r="2.5" fill="#1e1b24"/>` },
  { id: "scarf", x: 100, y: 128, svg: `
    <path d="M-48 -8 Q0 12 48 -8 L50 6 Q0 26 -50 6 Z" fill="#7bd389"
      ${L}/>
    <path d="M22 8 L34 40 L18 42 L10 12 Z" fill="#7bd389" ${L}/>
    <path d="M-30 2 L-30 12 M-12 7 L-12 17 M6 8 L6 18" ${L}/>` },
  { id: "necklace", x: 100, y: 128, svg: `
    <path d="M-36 -6 Q0 22 36 -6" fill="none" ${L}/>
    <g fill="#a78bfa" ${L}>
      <circle cx="-24" cy="4" r="4"/><circle cx="-12" cy="10" r="4"/>
      <circle cx="12" cy="10" r="4"/><circle cx="24" cy="4" r="4"/>
    </g>
    <path d="M0 10 l-7 -7 a5 5 0 0 1 7 -3 a5 5 0 0 1 7 3 Z"
      fill="#ff5c8a" ${L}/>` },
  { id: "tshirt", x: 100, y: 160, svg: `
    <path d="M-36 -26 Q0 -14 36 -26 L60 -8 L50 6 L44 2 L46 26
      Q0 32 -46 26 L-44 2 L-50 6 L-60 -8 Z" fill="#5bc0eb" ${L}/>
    <path d="M-12 -2 L0 10 L12 -2" fill="none" stroke="#ffffff"
      stroke-width="4" stroke-linecap="round"/>` },
  { id: "backpack", x: 170, y: 140, back: true, svg: `
    <rect x="-20" y="-28" width="40" height="52" rx="12"
      fill="#ff9f43" ${L}/>
    <rect x="-13" y="-2" width="26" height="18" rx="5" fill="#ffd166"
      ${L}/>
    <path d="M-10 -28 Q0 -40 10 -28" fill="none" ${L}/>` },
  { id: "jelly", x: 154, y: 66, svg: `
    <path d="M-16 4 C-16 -18 16 -18 16 4 Z" fill="#a78bfa" ${L}/>
    <path d="M-10 6 q-2 8 0 14 M0 6 q2 8 0 16 M10 6 q2 8 0 14"
      fill="none" stroke="#38bdf8" stroke-width="3.5"
      stroke-linecap="round"/>
    <circle cx="-5" cy="-4" r="2" fill="#fff"/>
    <circle cx="5" cy="-4" r="2" fill="#fff"/>` },
  { id: "pridepin", x: 74, y: 150, svg: `
    <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"
      ${L}/>
    <g transform="translate(-13 -9)">
      <rect width="26" height="3" fill="#e40303"/>
      <rect y="3" width="26" height="3" fill="#ff8c00"/>
      <rect y="6" width="26" height="3" fill="#ffed00"/>
      <rect y="9" width="26" height="3" fill="#008026"/>
      <rect y="12" width="26" height="3" fill="#24408e"/>
      <rect y="15" width="26" height="3" fill="#732982"/></g>` },
  { id: "transpin", x: 126, y: 150, svg: `
    <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"
      ${L}/>
    <g transform="translate(-13 -9)">
      <rect width="26" height="4" fill="#5bcefa"/>
      <rect y="4" width="26" height="3" fill="#f5a9b8"/>
      <rect y="7" width="26" height="4" fill="#ffffff"/>
      <rect y="11" width="26" height="3" fill="#f5a9b8"/>
      <rect y="14" width="26" height="4" fill="#5bcefa"/></g>` },
  { id: "nbpin", x: 100, y: 166, svg: `
    <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"
      ${L}/>
    <g transform="translate(-13 -9)">
      <rect width="26" height="4.5" fill="#fcf434"/>
      <rect y="4.5" width="26" height="4.5" fill="#ffffff"/>
      <rect y="9" width="26" height="4.5" fill="#9c59d1"/>
      <rect y="13.5" width="26" height="4.5" fill="#2c2c2c"/></g>` },
  { id: "star", x: 140, y: 108, svg: `
    <path d="M0 -12 L3.5 -4 L12 -3.5 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5
      L-5.5 2 L-12 -3.5 L-3.5 -4 Z" fill="#ffd34d" ${L}/>` },
];
