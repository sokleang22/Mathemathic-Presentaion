const $ = (s) => document.querySelector(s),
  main = $("#main");
const pages = [
  ["dash", "ផ្ទាំងគ្រប់គ្រង", "Dashboard"],
  ["lessons", "មេរៀន", "My Lessons"],
  ["present", "បទបង្ហាញ", "Presentation"],
  ["play", "សាកល្បងកូដ", "Try Code"],
  ["flow", "Algorithm & Flowchart", "Algorithm & Flowchart"],
  ["practice", "លំហាត់", "Practice Exercises"],
  ["progress", "វឌ្ឍនភាព", "Learning Progress"],
  ["settings", "ការកំណត់", "Settings"],
];
const fresh = () => ({
  done: {},
  slides: {},
  tries: 0,
  solved: {},
  log: [],
  last: "f",
  theme: "",
  lang: 0,
  fs: 14,
  speed: 700,
  notes: false,
  api: "",
});
let S = fresh();
try {
  Object.assign(S, JSON.parse(localStorage.codeclass));
} catch (e) {}
const save = () => {
  try {
    localStorage.codeclass = JSON.stringify(S);
  } catch (e) {}
};
const log = (t) => {
  S.log = [t, ...S.log].slice(0, 6);
  save();
};
const esc = (t) =>
  String(t).replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
const hi = (l) =>
  esc(l).replace(
    /("[^"]*"|'[^']*')|\b(int|long|unsigned|for|if|else|return|using|namespace|cin|cout)\b|(#include)/g,
    (m, s) => `<span class="${s ? "s" : "k"}">${m}</span>`,
  );
const code = (id, cur) =>
  "<pre>" +
  P[id].code
    .split("\n")
    .map(
      (l, i) =>
        `<span class="ln${i === cur ? " cur" : ""}">${i + 1}  ${hi(l)}</span>`,
    )
    .join("") +
  "</pre>";
const card = (h, b) => `<section class="card"><h3>${h}</h3>${b}</section>`;
const pick = (id, f) =>
  Object.keys(P)
    .map(
      (k) =>
        `<button class="${k === id ? "p" : ""}" onclick="${f}('${k}')">${P[k].title}</button>`,
    )
    .join(" ");
const solved = () => Object.keys(S.solved).length;
const pct = () =>
  Math.round(((Object.keys(S.done).length + solved()) / (24 + 8)) * 100);
let timer;
const stop = () => {
  clearInterval(timer);
  timer = 0;
};

function chart(id, on) {
  const p = P[id],
    y = (i) => 10 + i * 58,
    g = p.nodes
      .map(([t, l], i) => {
        const c = i === on ? "on" : "",
          Y = y(i);
        const shape =
          t === "d"
            ? `<polygon class="${c}" points="180,${Y - 4} 270,${Y + 18} 180,${Y + 40} 90,${Y + 18}"/>`
            : t === "io"
              ? `<polygon class="${c}" points="105,${Y} 275,${Y} 255,${Y + 36} 85,${Y + 36}"/>`
              : `<rect class="${c}" x="90" y="${Y}" width="180" height="36" rx="${t === "o" ? 18 : 3}"/>`;
        const skip = p.back.some((b, k) => k % 2 === 0 && b === i);
        return (
          shape +
          `<text x="180" y="${Y + 23}">${esc(l)}</text>` +
          (i < p.nodes.length - 1 && !skip
            ? `<path class="${i + 1 === on ? "on" : ""}" d="M180 ${Y + (t === "d" ? 40 : 36)}V${y(i + 1) - 4}" marker-end="url(#a)"/>`
            : "")
        );
      })
      .join("");
  let e = "";
  for (let k = 0; k < p.back.length; k += 2) {
    const [a, b] = [p.back[k], p.back[k + 1]],
      x = 25 + k * 12;
    e += `<path class="${b === on ? "on" : ""}" d="M90 ${y(a) + 18}H${x}V${y(b) + 18}H90" marker-end="url(#a)"/>`;
  }
  for (let k = 0; k < p.exit.length; k += 2) {
    const [a, b] = [p.exit[k], p.exit[k + 1]],
      x = 335 - k * 12;
    e += `<path class="${b === on ? "on" : ""}" d="M270 ${y(a) + 18}H${x}V${y(b) + 18}H270" marker-end="url(#a)"/><text x="292" y="${y(a) + 12}">No</text>`;
  }
  return `<svg viewBox="0 0 360 ${y(p.nodes.length)}"><defs><marker id="a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8"/></marker></defs>${g}${e}</svg>`;
}

// Step-by-step: code, variables and flowchart share one step index
let cur = "f",
  R,
  k = 0;
function flow(id = cur) {
  stop();
  cur = id;
  R = run(id, P[id].def);
  k = 0;
  main.innerHTML =
    pick(id, "flow") +
    `<div class="card">n / rows <input id="n" type="number" value="${P[id].def}" style="width:80px"> <button onclick="load()">Load</button> <button onclick="go(-1)">◀ Previous</button> <button onclick="go(1)">Next ▶</button> <button id="auto" class="p" onclick="auto()">Auto Play</button> <button onclick="k=0;stop();step()">Reset</button> Speed <select onchange="S.speed=+this.value;save();if(timer){stop();auto()}">${[1400, 700, 250].map((v, i) => `<option value="${v}" ${v === S.speed ? "selected" : ""}>${["0.5×", "1×", "3×"][i]}</option>`).join("")}</select></div><div class="grid" id="st"></div>`;
  step();
}
function load() {
  const r = run(cur, Number($("#n").value || NaN));
  if (r.error) return alert(r.error);
  stop();
  R = r;
  k = 0;
  step();
}
function step() {
  const s = R.steps[k];
  $("#st").innerHTML =
    card("Source code", code(cur, s.line)) +
    card("Flowchart", chart(cur, s.node)) +
    card(
      "ការពន្យល់",
      `<p>${esc(s.msg)}</p><progress value="${k + 1}" max="${R.steps.length}"></progress>Step ${k + 1}/${R.steps.length} · ${k + 1 === R.steps.length ? "Finished" : timer ? "Running" : "Paused"}<h4>Variables</h4><pre>${Object.entries(
        s.vars,
      )
        .map(([a, b]) => a + " = " + b)
        .join("\n")}</pre><h4>Output</h4><pre>${esc(s.out)}</pre>`,
    );
  $("#auto").textContent = timer ? "Pause" : k ? "Resume" : "Auto Play";
}
function go(d) {
  k = Math.max(0, Math.min(R.steps.length - 1, k + d));
  step();
}
function auto() {
  if (timer) {
    stop();
  } else
    timer = setInterval(() => {
      go(1);
      if (k === R.steps.length - 1) {
        stop();
        step();
      }
    }, S.speed);
  step();
}

function lesson(id = S.last) {
  S.last = id;
  save();
  const p = P[id];
  const parts = [
    ["Introduction", p.intro],
    ["Problem Description", p.problem],
    ["Mathematical Concept", `<pre>${p.math}</pre>`],
    ["Algorithm", "<ol><li>" + p.algo.join("<li>") + "</ol>"],
    ["Flowchart", chart(id, -1)],
    ["Pseudocode", `<pre>${p.pseudo}</pre>`],
    ["C++ Program", code(id)],
    [
      "Code Explanation",
      "<ol>" + p.explain.map((x) => "<li>" + x).join("") + "</ol>",
    ],
    [
      "Interactive Execution",
      `<button onclick="location.hash='play'">Code Playground</button> <button onclick="location.hash='flow'">Step by step</button>`,
    ],
    ["Sample Output", `<pre>${run(id, p.def).out}</pre>`],
    ["Practice Exercise", p.practice],
    ["Summary", p.summary],
  ];
  main.innerHTML =
    pick(id, "lesson") +
    parts
      .map(([h, b], i) =>
        card(
          `${i + 1}. ${h}`,
          b +
            `<p><label><input type="checkbox" ${S.done[id + i] ? "checked" : ""} onchange="mark('${id + i}',this.checked)"> រៀនចប់ផ្នែកនេះ</label>`,
        ),
      )
      .join("");
}
function mark(x, v) {
  v ? (S.done[x] = 1) : delete S.done[x];
  save();
}

let deck = [],
  at = 0,
  t0,
  clock;
function start(id) {
  stop();
  S.last = id;
  save();
  const p = P[id],
    ul = (a) => "<ol><li>" + a.join("<li>") + "</ol>";
  deck = [
    ["CodeClass", "<h3>Learn. Code. Run. Understand.</h3>"],
    [p.title, "<h3>💻 C++ Programming</h3>"],
    ["Introduction", p.intro],
    ["Problem Description", p.problem],
    ["Mathematical Concept", `<pre>${p.math}</pre>`],
    ["Algorithm", ul(p.algo)],
    ["Flowchart", chart(id, -1)],
    ["Pseudocode", `<pre>${p.pseudo}</pre>`],
    ["C++ Source Code", code(id)],
    [
      "Step-by-Step",
      ul(
        id === "f"
          ? [
              "fact = 1",
              "1 → 1 → 2 → 6 → 24 → 120",
              "Condition មិនពិត ពេល i = 6",
            ]
          : ["row 0: 1", "row 2: 1, 1+1=2, 1", "row 4: 1 4 6 4 1"],
      ),
    ],
    ["Program Output", `<pre>${run(id, 5).out}</pre>`],
    ["Conclusion", p.summary],
    ["អរគុណ!", "<h3>Thank you · សំណួរ?</h3>"],
  ];
  at = 0;
  t0 = Date.now();
  $("#show").hidden = false;
  $("#show")
    .requestFullscreen?.()
    .catch(() => {});
  clearInterval(clock);
  clock = setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000),
      e = $("#time");
    if (e)
      e.textContent =
        Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }, 1000);
  log("Presentation: " + p.title);
  slide(0, id);
}
let deckId;
function startAU() {
  start(S.last);
  deck = AU;
  log("Presentation: Angkor University");
  slide(0, "au");
}
function fit() {
  const f = $(".fit");
  if (!f) return;
  const z = Math.min((innerWidth - 16) / 1920, (innerHeight - 110) / 1080);
  f.style.width = 1920 * z + "px";
  f.style.height = 1080 * z + "px";
  f.firstChild.style.transform = `scale(${z})`;
}
addEventListener("resize", fit);
// Optional pictures: assets/images/logo.png and assets/images/school.jpg
function picture(src, sel) {
  const i = new Image();
  i.onload = () =>
    document.querySelectorAll(sel).forEach((e) => {
      e.style.background = `url(${src}) center/${src.endsWith("png") ? "contain" : "cover"} no-repeat`;
      e.style.border = "0";
      e.innerHTML = "";
    });
  i.src = src;
}

function slide(i, id) {
  deckId = id || deckId;
  if (i >= deck.length) return finishPresentation();
  at = Math.max(0, Math.min(deck.length - 1, i));
  S.slides[deckId + at] = 1;
  save();
  $("#show").innerHTML =
    `${deck[at][2] ? `<div class="fit"><div class="deck">${deck[at][1]}</div></div>` : `<div class="slide"><h2>${deck[at][0]}</h2>${deck[at][1]}</div>`}<progress value="${at + 1}" max="${deck.length}"></progress><div class="bar"><button onclick="slide(at-1)" ${at === 0 ? "disabled" : ""}>◀</button>${at + 1}/${deck.length}${at + 1 < deck.length ? `<button onclick="slide(at+1)">▶</button>` : `<button class="p" onclick="finishPresentation()">Finish and continue →</button>`}<button onclick="thumbs()">▦ Slides</button><button onclick="S.notes=!S.notes;slide(at)">Notes</button><span id="time"></span><button onclick="quit()">✕ Exit</button></div>${S.notes && !deck[at][2] ? `<p>🎤 ${at > 0 && at < 12 ? "ពន្យល់ “" + deck[at][0] + "” ដោយឧទាហរណ៍ n = 5 រួចសួរសិស្ស។" : "ស្វាគមន៍ ឬអរគុណសិស្ស។"}</p>` : ""}`;
  fit();
  picture("assets/images/logo.png", ".deck .logo");
  picture("assets/images/school.jpg", "#cover>div:first-child");
}
function finishPresentation() {
  const id = P[deckId] ? deckId : S.last;
  quit();
  main.innerHTML =
    card(
      "Presentation complete!",
      `<p>You finished <b>${P[id].title}</b>. Keep going with a short learning path:</p>`,
    ) +
    '<div class="grid">' +
    card(
      "1. Review the lesson",
      '<p>Revisit the algorithm, flowchart, pseudocode, and worked example.</p><button class="p" onclick="location.hash=\'lessons\'">Open lesson</button>',
    ) +
    card(
      "2. Practice what you learned",
      '<p>Answer the factorial and Pascal’s Triangle questions and check your work.</p><button class="p" onclick="location.hash=\'practice\'">Start exercises</button>',
    ) +
    card(
      "3. Try it in code",
      '<p>Change the input and run the program in the C++ playground.</p><button class="p" onclick="location.hash=\'play\'">Open code playground</button>',
    ) +
    "</div>" +
    '<button onclick="location.hash=\'present\'">Back to presentations</button>';
}
function thumbs() {
  $("#show").innerHTML =
    '<div class="grid slide">' +
    deck
      .map((d, i) => `<button onclick="slide(${i})">${i + 1}. ${d[0]}</button>`)
      .join("") +
    "</div>";
}
function quit() {
  $("#show").hidden = true;
  clearInterval(clock);
  if (document.fullscreenElement) document.exitFullscreen();
}
addEventListener("keydown", (e) => {
  if ($("#show").hidden) return;
  if ($("#show").dataset.pptxViewer) return;
  if (["ArrowRight", " ", "PageDown"].includes(e.key)) {
    e.preventDefault();
    slide(at + 1);
  } else if (["ArrowLeft", "PageUp"].includes(e.key)) slide(at - 1);
  else if (e.key === "Escape") quit();
});

function play(id = S.last) {
  S.last = id;
  save();
  main.innerHTML =
    pick(id, "play") +
    `<p><b>Educational Simulation Mode – This is not real C++ compilation.</b><br>Simulation ដំណើរការតាមកូដដើម ការកែកូដមិនប្តូរលទ្ធផលទេ។</p><div class="grid"><div class="card" id="box">main.cpp <button onclick="navigator.clipboard?.writeText($('#ed').value)">Copy</button> <button onclick="play('${id}')">Reset</button> <button onclick="$('#box').requestFullscreen?.()">⛶</button><div class="ed"><pre id="nums"></pre><textarea id="ed" spellcheck="false">${esc(P[id].code)}</textarea></div></div><div class="card">Input <input id="in" type="number" value="5"> <button class="p" onclick="exec('${id}')">Run Code</button> <button onclick="$('#out').textContent='';$('#status').textContent='Ready'">Clear Output</button>${S.api ? ` <button onclick="real()">Run real C++ (API)</button>` : ""}<p id="status">Ready</p><pre id="out"></pre></div></div>`;
  const ed = $("#ed"),
    nums = () =>
      ($("#nums").textContent = ed.value
        .split("\n")
        .map((_, i) => i + 1)
        .join("\n"));
  nums();
  ed.oninput = nums;
  ed.onscroll = () => ($("#nums").scrollTop = ed.scrollTop);
  ed.onkeydown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      ed.setRangeText("    ", ed.selectionStart, ed.selectionEnd, "end");
      nums();
    }
  };
}
function exec(id) {
  const r = run(id, Number($("#in").value || NaN));
  $("#status").textContent = r.error ? "Error" : "Simulation finished";
  $("#out").textContent =
    r.error ||
    r.out +
      "\n\n--- ការគណនា ---\n" +
      r.steps
        .filter((s) => /[×+] .*=|ខាងចុង/.test(s.msg))
        .map((s) => s.msg)
        .join("\n");
  S.tries++;
  log("Run: " + P[id].title);
}
async function real() {
  $("#status").textContent = "Sending to compiler API…";
  try {
    const r = await fetch(
      S.api.replace(/\/$/, "") + "/submissions?base64_encoded=false&wait=true",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language_id: 54,
          source_code: $("#ed").value,
          stdin: $("#in").value,
        }),
      },
    );
    const d = await r.json();
    if (!r.ok) throw Error(r.status);
    $("#status").textContent = d.status?.description || "Done";
    $("#out").textContent = d.stdout || d.compile_output || d.stderr || "";
  } catch (e) {
    $("#status").textContent = "API error: " + e.message;
  }
}

const Q = [
  ["f", "គណនា 5!", "5", "120"],
  ["f", "គណនា 7!", "7", "5040"],
  ["f", "គណនា 0!", "0", "1"],
  ["f", "for (i=1; i<=4; i++) ដំណើរការប៉ុន្មានដង?", "i <= 4", "4"],
  ["p", "Pascal 5 rows៖ row ចុងក្រោយ? (ដកឃ្លាដោយ space)", "5", "1 4 6 4 1"],
  ["p", "Pascal 7 rows៖ row ចុងក្រោយ?", "7", "1 6 15 20 15 6 1"],
  ["p", "Nested Loop៖ 4 rows បង្ហាញលេខសរុបប៉ុន្មាន?", "1+2+3+4", "10"],
  ["p", "ធាតុកណ្តាល C(4,2) = ?", "C(3,1)+C(3,2)", "6"],
];
function practice() {
  main.innerHTML =
    '<div class="grid">' +
    Q.map(([id, q, inp, a], i) =>
      card(
        `${P[id].title} ${S.solved[i] ? "✅" : ""}`,
        `<p>${q}<br>Input: ${inp} · Output: លេខ</p><input id="a${i}" aria-label="answer"> <button class="p" onclick="check(${i})">Check</button> <button onclick="practice()">Reset</button> <button onclick="location.hash='play';play('${id}')">Code editor / Run</button><p id="r${i}"></p><details><summary>Show solution</summary><pre>${a}</pre>${P[id].summary}</details>`,
      ),
    ).join("") +
    "</div>";
}
function check(i) {
  const ok =
    $("#a" + i)
      .value.trim()
      .replace(/\s+/g, " ") === Q[i][3];
  S.tries++;
  if (ok) S.solved[i] = 1;
  log("Practice " + (i + 1) + (ok ? " ✓" : " ✗"));
  $("#r" + i).textContent = ok
    ? "✅ ត្រឹមត្រូវ!"
    : "❌ មិនទាន់ត្រឹមត្រូវ សូមព្យាយាមម្តងទៀត";
}

const stats = () =>
  '<div class="grid">' +
  [
    ["Total Lessons", 2],
    [
      "Completed Lessons",
      Object.keys(P).filter((id) =>
        [...Array(12).keys()].every((i) => S.done[id + i]),
      ).length,
    ],
    ["Practice Exercises", solved() + "/8"],
    [
      "Learning Progress",
      pct() + '%<progress value="' + pct() + '" max="100"></progress>',
    ],
  ]
    .map(([a, b]) => card(a, `<h2>${b}</h2>`))
    .join("") +
  "</div>";
const R_ = {
  dash: () =>
    (main.innerHTML =
      card(
        "សូមស្វាគមន៍មកកាន់ CodeClass",
        "រៀនសរសេរកម្មវិធី សាកល្បងកូដ និងយល់ដឹងពីដំណើរការកូដ។",
      ) +
      stats() +
      card("Continue Learning", pick("", "location.hash='lessons';lesson")) +
      card(
        "Quick Actions",
        `<button class="p" onclick="start(S.last)">▶ Presentation Mode</button> <button onclick="location.hash='play'">Playground</button> <button onclick="location.hash='lessons'">Lessons</button> <button onclick="location.hash='flow'">Flowcharts</button>`,
      ) +
      card(
        "Recent Activities",
        S.log.map(esc).join("<br>") || "មិនទាន់មានសកម្មភាព",
      )),
  lessons: () => lesson(),
  present: () =>
    (main.innerHTML = card(
      "ជ្រើសរើសបទបង្ហាញ",
      pick("", "start") +
        ' <button class="p" onclick="startAU()">Slide សាកលវិទ្យាល័យ អង្គរ</button>',
    )),
  play: () => play(),
  flow: () => flow(S.last),
  practice,
  progress: () =>
    (main.innerHTML =
      stats() +
      card(
        "Details",
        `Slides viewed: ${Object.keys(S.slides).length}/33<br>Attempts: ${S.tries}<br>Last lesson: ${P[S.last].title}`,
      )),
  settings: () =>
    (main.innerHTML = card(
      "Settings",
      `<p><button onclick="$('#theme').click()">Dark / Light</button> <button onclick="$('#lang').click()">ខ្មែរ / English</button><p>Code & editor font <input type="number" min="11" max="24" value="${S.fs}" onchange="S.fs=+this.value;apply()"><p>Animation speed (ms) <input type="number" min="100" max="3000" value="${S.speed}" onchange="S.speed=Math.max(100,+this.value);save()"><p><label><input type="checkbox" ${S.notes ? "checked" : ""} onchange="S.notes=this.checked;save()"> Speaker notes</label><p>Judge0-compatible API URL (no keys)<br><input id="api" value="${esc(S.api).replace(/"/g, "&quot;")}" onchange="S.api=this.value.trim();save()"><p><button onclick="if(confirm('Reset progress?')){Object.assign(S,{done:{},slides:{},tries:0,solved:{},log:[]});save();route()}">Reset progress</button>`,
    )),
};
function apply() {
  document.body.classList.toggle("light", S.theme === "light");
  document.documentElement.style.setProperty("--fs", S.fs + "px");
  save();
}
function route() {
  stop();
  const requested = location.hash.slice(1);
  const h = R_[requested] ? requested : "present";
  $("#nav").innerHTML = pages
    .filter((p) => !["dash", "lessons", "flow", "practice", "progress", "settings"].includes(p[0]))
    .map(
      (p, i) =>
        `<a href="#${p[0]}" class="${p[0] === h ? "on" : ""}" ${p[0] === h ? 'aria-current="page"' : ""}>${p[0] === "present" ? "▣" : "⌨"} ${p[S.lang ? 2 : 1]}</a>`,
    )
    .join("");
  $("#title").textContent = pages.find((p) => p[0] === h)[S.lang ? 2 : 1];
  document.body.classList.remove("mini");
  $("#menu").setAttribute("aria-expanded", "false");
  R_[h]();
}
$("#menu").onclick = () => {
  const open = document.body.classList.toggle("mini");
  $("#menu").setAttribute("aria-expanded", String(open));
};
$("#theme").onclick = () => {
  S.theme = S.theme ? "" : "light";
  apply();
};
$("#lang").onclick = () => {
  S.lang = S.lang ? 0 : 1;
  save();
  route();
};
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
addEventListener("hashchange", route);
apply();
route();
