/**
 * Demo cat-motion: builds the side-view cat (two poses) and wires the
 * buttons. States are CSS classes on #demoCat, see cat-motion.css.
 */

const cat = document.getElementById("demoCat");
const stage = document.getElementById("stage");
const status = document.getElementById("status");

const STATUS = {
  idle: "steht und atmet / idle, breathing",
  walk: "läuft / walking",
  sit: "setzt sich hin / sitting down",
  jump: "springt / jumping",
  lick: "leckt sich die Pfote / licking paw",
  stretch: "streckt sich / stretching",
  random: "Zufallsmodus / random mode",
};

/** One leg of the standing cat; far legs are darker (fur-shade). */
function leg(x, far) {
  const cls = far ? "cat-shade" : "cat-fur";
  return `<g class="leg${far ? " leg-far" : ""}">
    <path class="${cls} cat-outline"
      d="M${x} 118 q-4 26 2 40 q8 4 12 -2 q2 -18 -2 -38 Z"/>
  </g>`;
}

/** Standing cat, facing right, viewBox 0 0 240 170. */
function poseStand() {
  return `<g id="pose-stand"><svg viewBox="0 0 240 170">
    <g id="g-tail">
      <path class="cat-tail cat-outline" d="M52 128 C30 122 22 100 30 82
        C34 74 42 72 46 78 C40 92 46 108 62 114 Z"/>
    </g>
    <g id="g-body">
      <path class="cat-fur cat-outline" d="M50 128 C44 96 66 74 104 70
        C146 66 176 82 182 108 C186 128 172 140 148 142 L72 142
        C58 140 52 136 50 128 Z"/>
      <path class="cat-shade" d="M60 132 C90 140 140 140 172 128 C170 136
        156 141 140 142 L72 142 C64 140 61 137 60 132 Z"/>
    </g>
    ${leg(74, true)}${leg(96, false)}${leg(148, true)}${leg(166, false)}
    <g id="g-paw">
      <path class="cat-fur cat-outline" d="M150 118 q-2 24 2 38 q8 5 13 0
        q2 -18 -3 -38 Z"/>
    </g>
    <g id="g-head">
      <path class="cat-ear cat-outline" d="M158 34 L164 12 L180 30 Z"/>
      <path class="cat-ear cat-outline" d="M186 32 L198 14 L202 38 Z"/>
      <circle class="cat-fur cat-outline" cx="182" cy="56" r="30"/>
      <circle class="cat-eye" cx="192" cy="52" r="4.5"/>
      <circle class="cat-glint" cx="193.5" cy="50.5" r="1.4"/>
      <path class="cat-nose" d="M206 62 q6 2 0 6 q-6 -4 0 -6 Z"/>
      <path class="cat-line" d="M198 70 q6 4 10 0"/>
      <path class="cat-whisker" d="M204 60 L224 56 M204 66 L224 68"/>
      <ellipse class="cat-blush" cx="196" cy="66" rx="6" ry="4"/>
      <path id="tongue" fill="#e0708a" d="M196 72 q4 10 0 14 q-5 -4 0 -14 Z"/>
    </g>
  </svg></g>`;
}

/** Sitting cat, facing right (haunch down, chest up). */
function poseSit() {
  return `<g id="pose-sit"><svg viewBox="0 0 240 170">
    <g id="g-tail-sit">
      <path class="cat-tail cat-outline" d="M196 142 C220 140 232 128 228
        116 C226 110 220 110 219 116 C221 124 212 132 194 134 Z"/>
    </g>
    <path class="cat-fur cat-outline" d="M70 142 C48 138 40 116 52 98
      C64 80 92 74 112 84 C132 94 142 116 140 132 C138 140 130 142
      120 142 Z"/>
    <path class="cat-fur cat-outline" d="M104 88 C118 76 138 72 152 80
      C164 87 168 100 164 112 L128 142 L104 142 C100 122 100 104
      104 88 Z"/>
    <path class="cat-fur cat-outline" d="M128 118 q-3 18 1 24 q7 4 11 0
      q1 -12 -2 -24 Z"/>
    <path class="cat-shade" d="M62 132 C84 140 116 140 136 132 C134 139
      126 142 116 142 L72 142 C66 140 63 137 62 132 Z"/>
    <g id="g-head-sit">
      <path class="cat-ear cat-outline" d="M136 52 L142 30 L158 48 Z"/>
      <path class="cat-ear cat-outline" d="M164 50 L176 32 L180 56 Z"/>
      <circle class="cat-fur cat-outline" cx="160" cy="74" r="28"/>
      <circle class="cat-eye" cx="170" cy="70" r="4.5"/>
      <circle class="cat-glint" cx="171.5" cy="68.5" r="1.4"/>
      <path class="cat-nose" d="M174 80 q6 2 0 6 q-6 -4 0 -6 Z"/>
      <path class="cat-line" d="M166 88 q6 4 10 0"/>
      <path class="cat-whisker" d="M172 78 L192 74 M172 84 L192 86"/>
      <ellipse class="cat-blush" cx="174" cy="84" rx="6" ry="4"/>
    </g>
  </svg></g>`;
}

cat.innerHTML = poseStand() + poseSit();

const DURATION = { walk: 2600, sit: 3200, jump: 950, lick: 2400,
  stretch: 2100 };
const STATES = Object.keys(DURATION);
let timer = null;
let randomTimer = null;

/** Run one state, then go back to idle. */
function doState(state) {
  window.clearTimeout(timer);
  cat.className = cat.className.replace(/st-\w+/g, "").trim();
  cat.classList.add(`st-${state}`);
  status.textContent = STATUS[state];
  if (state === "walk") walkAcross();
  timer = window.setTimeout(() => {
    cat.classList.remove(`st-${state}`);
    cat.classList.add("st-idle");
    status.textContent = STATUS.idle;
  }, DURATION[state]);
}

/** Walk to a random spot on the stage, looking where it goes. */
function walkAcross() {
  const width = stage.clientWidth || 600;
  const max = Math.max(10, 100 - 19000 / width);
  const to = 4 + Math.random() * (max - 4);
  const from = parseFloat(cat.style.left) || 40;
  cat.classList.toggle("face-left", to < from);
  cat.style.transitionDuration = `${DURATION.walk}ms`;
  cat.style.left = `${to}%`;
}

document.querySelectorAll("[data-state]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const state = btn.dataset.state;
    if (state === "random") {
      if (randomTimer) {
        window.clearInterval(randomTimer);
        randomTimer = null;
        btn.setAttribute("aria-pressed", "false");
        status.textContent = STATUS.idle;
        return;
      }
      btn.setAttribute("aria-pressed", "true");
      doState(STATES[Math.floor(Math.random() * STATES.length)]);
      randomTimer = window.setInterval(() =>
        doState(STATES[Math.floor(Math.random() * STATES.length)]), 2800);
      return;
    }
    doState(state);
  });
});

const btnPause = document.getElementById("btnPause");
btnPause.addEventListener("click", () => {
  const paused = document.body.classList.toggle("demo-paused");
  btnPause.setAttribute("aria-pressed", String(paused));
  btnPause.textContent = paused ? "Weiter" : "Pausieren";
});
