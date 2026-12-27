// Your own slide files (PDF exported from PowerPoint), kept in this browser.
let PDF = null,
  task;
if (window.pdfjsLib)
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const db = new Promise((ok, no) => {
  const r = indexedDB.open("codeclass-files", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("f");
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
async function store(mode, fn) {
  const t = (await db).transaction("f", mode),
    r = fn(t.objectStore("f"));
  return new Promise((ok, no) => {
    t.oncomplete = () => ok(r.result);
    t.onerror = t.onabort = () => no(t.error);
  });
}
async function addFiles(list) {
  for (const f of list) {
    if (!/\.pdf$/i.test(f.name)) {
      alert(f.name + ": សូម Save As PDF ក្នុង PowerPoint ជាមុនសិន");
      continue;
    }
    try {
      await store("readwrite", (s) => s.put(f, f.name));
    } catch (e) {
      alert("រក្សាទុកមិនបាន: " + f.name);
    }
  }
  R_.present();
}
async function openFile(name) {
  if (!window.pdfjsLib) return alert("ត្រូវការ Internet ដើម្បីបើក PDF");
  try {
    const f = await store("readonly", (s) => s.get(name));
    PDF = await pdfjsLib.getDocument({
      data: await f.arrayBuffer(),
      isEvalSupported: false,
    }).promise;
  } catch (e) {
    return alert("បើកឯកសារមិនបាន");
  }
  $("#show").hidden = false;
  $("#show")
    .requestFullscreen?.()
    .catch(() => {});
  at = 0;
  slide(0);
}
const oldSlide = slide,
  oldQuit = quit;
slide = function (i, id) {
  if (!PDF) return oldSlide(i, id);
  at = Math.max(0, Math.min(PDF.numPages - 1, i));
  $("#show").innerHTML =
    `<canvas></canvas><div class="bar"><button onclick="slide(at-1)">◀</button>${at + 1}/${PDF.numPages}<button onclick="slide(at+1)">▶</button><button onclick="quit()">✕ Exit</button></div>`;
  draw();
};
async function draw() {
  const c = $("#show canvas"),
    page = await PDF.getPage(at + 1);
  if (!c.isConnected) return;
  const b = page.getViewport({ scale: 1 }),
    z = Math.min((innerWidth - 16) / b.width, (innerHeight - 70) / b.height),
    d = devicePixelRatio || 1,
    v = page.getViewport({ scale: z * d });
  c.width = v.width;
  c.height = v.height;
  c.style.width = v.width / d + "px";
  task?.cancel();
  task = page.render({ canvasContext: c.getContext("2d"), viewport: v });
  task.promise.catch(() => {});
}
quit = function () {
  PDF = null;
  oldQuit();
};
addEventListener("resize", () => {
  if (PDF) draw();
});

const builtIn = R_.present;
R_.present = async () => {
  builtIn();
  const box = document.createElement("div");
  box.className = "card";
  main.prepend(box);
  let names = [];
  try {
    names = await store("readonly", (s) => s.getAllKeys());
  } catch (e) {}
  box.innerHTML =
    '<h3>Slide របស់ខ្ញុំ</h3><p>PowerPoint › Save As › PDF រួចបន្ថែមនៅទីនេះ</p><input type="file" accept=".pdf" multiple onchange="addFiles(this.files)">';
  names.forEach((n) => {
    const p = document.createElement("p"),
      o = document.createElement("button"),
      x = document.createElement("button");
    o.textContent = "▶ " + n;
    o.className = "p";
    o.onclick = () => openFile(n);
    x.textContent = "លុប";
    x.onclick = async () => {
      if (confirm(n + " ?")) {
        await store("readwrite", (s) => s.delete(n));
        R_.present();
      }
    };
    p.append(o, " ", x);
    box.append(p);
  });
  if (location.hash !== "#present") box.remove();
};
// present() redraws the whole page
const redraw = R_.present;
R_.present = () => {
  main.innerHTML = "";
  redraw();
};
const home = R_.dash;
R_.dash = () => {
  home();
  main.insertAdjacentHTML(
    "afterbegin",
    '<div class="hero"><div class="hlogo">Logo</div><div><h2>សាកលវិទ្យាល័យ អង្គរ</h2>ANGKOR UNIVERSITY · គុណភាព ពុទ្ធិ សីលធម៌</div></div>',
  );
  picture("assets/images/logo.png", ".hlogo");
};
route();
