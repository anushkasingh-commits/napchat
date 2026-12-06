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
      d="M${x} 138 q-4 20 0 30 q7 6 14 0 q3 -16 -1 -30 Z"/>
  </g>`;
}

/** The head, shared by both poses (3/4 view, facing right). */
function head(cx, cy) {
  return `<g id="g-head">
    <path class="cat-fur cat-outline" d="M${cx - 26} ${cy - 18}
      L${cx - 20} ${cy - 44} L${cx - 2} ${cy - 26} Z"/>
    <path class="cat-fur cat-outline" d="M${cx + 4} ${cy - 26}
      L${cx + 16} ${cy - 46} L${cx + 22} ${cy - 20} Z"/>
    <path class="cat-ear" d="M${cx - 23} ${cy - 22} L${cx - 19}
      ${cy - 38} L${cx - 8} ${cy - 27} Z"/>
    <path class="cat-ear" d="M${cx + 7} ${cy - 27} L${cx + 15}
      ${cy - 40} L${cx + 19} ${cy - 24} Z"/>
    <circle class="cat-fur cat-outline" cx="${cx}" cy="${cy}" r="32"/>
    <circle class="cat-eye" cx="${cx - 10}" cy="${cy - 4}" r="4.5"/>
    <circle class="cat-glint" cx="${cx - 8.5}" cy="${cy - 5.5}" r="1.4"/>
    <circle class="cat-eye" cx="${cx + 12}" cy="${cy - 4}" r="4.5"/>
    <circle class="cat-glint" cx="${cx + 13.5}" cy="${cy - 5.5}" r="1.4"/>
    <path class="cat-nose" d="M${cx + 1} ${cy + 7} q6 1 3 6 q-6 3 -6 -2
      q0 -3 3 -4 Z"/>
    <path class="cat-line" d="M${cx - 2} ${cy + 15} q4 4 8 1 M${cx + 6}
      ${cy + 16} q4 3 8 -1"/>
    <path class="cat-whisker" d="M${cx - 24} ${cy + 6} L${cx - 44}
      ${cy + 2} M${cx - 24} ${cy + 12} L${cx - 44} ${cy + 14}
      M${cx + 24} ${cy + 6} L${cx + 42} ${cy + 3}
      M${cx + 24} ${cy + 12} L${cx + 42} ${cy + 15}"/>
    <ellipse class="cat-blush" cx="${cx - 18}" cy="${cy + 10}"
      rx="7" ry="4.5"/>
    <ellipse class="cat-blush" cx="${cx + 22}" cy="${cy + 10}"
      rx="7" ry="4.5"/>
    <path id="tongue" fill="#e0708a" d="M${cx + 2} ${cy + 17}
      q5 9 1 15 q-7 -3 -4 -15 Z"/>
  </g>`;
}

/** Standing cat, facing right, viewBox 0 0 260 190. */
function poseStand() {
  return `<svg id="pose-stand" viewBox="0 0 260 190">
    <g id="g-tail">
      <path class="cat-tail cat-outline" d="M66 136 C40 132 26 110 33 88
        C37 76 50 74 55 83 C49 100 57 118 74 124 Z"/>
      <path class="cat-line" d="M44 108 q8 -4 14 0 M40 96 q7 -4 13 0"/>
    </g>
    <g id="g-body">
      <path class="cat-fur cat-outline" d="M62 152 C50 122 62 92 100 80
        C142 68 176 84 184 112 C190 136 176 152 152 154 L82 154
        C70 153 64 153 62 152 Z"/>
      <path class="cat-line" d="M96 84 q6 10 2 20 M120 80 q6 10 2 20
        M144 84 q6 10 2 20"/>
      <path class="cat-shade" d="M70 146 C100 154 150 154 178 142 C176 150
        162 154 146 154 L82 154 C74 153 71 150 70 146 Z"/>
    </g>
    ${leg(84, true)}${leg(104, false)}${leg(146, true)}${leg(166, false)}
    <g id="g-paw">
      <path class="cat-fur cat-outline" d="M150 136 q-3 20 1 32 q8 5 14 0
        q2 -18 -3 -32 Z"/>
    </g>
    ${head(192, 74)}
  </svg>`;
}

/** Sitting cat, facing right (haunch down, chest up). */
function poseSit() {
  return `<svg id="pose-sit" viewBox="0 0 260 190">
    <g id="g-tail-sit">
      <path class="cat-tail cat-outline" d="M196 158 C226 156 244 142 240
        126 C238 118 230 118 229 126 C231 136 218 146 194 148 Z"/>
    </g>
    <ellipse class="cat-fur cat-outline" cx="98" cy="128" rx="52" ry="42"/>
    <path class="cat-fur cat-outline" d="M112 96 C128 78 152 72 168 82
      C182 91 186 108 182 124 L146 158 L112 158 C106 134 106 112
      112 96 Z"/>
    <path class="cat-shade" d="M62 146 C92 156 140 156 168 144 C164 154
      148 159 128 159 L84 159 C72 157 64 153 62 146 Z"/>
    <path class="cat-fur cat-outline" d="M136 120 q-3 28 1 48
      q3 5 10 5 q8 0 10 -5 q2 -28 -3 -48 Z"/>
    <path class="cat-fur cat-outline" d="M158 122 q-2 26 1 46
      q3 5 10 5 q8 0 10 -5 q2 -26 -3 -46 Z"/>
    <path class="cat-line" d="M146 160 v7 M167 160 v7"/>
    <ellipse class="cat-fur cat-outline" cx="66" cy="166" rx="16" ry="8"/>
    ${head(168, 72)}
  </svg>`;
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
