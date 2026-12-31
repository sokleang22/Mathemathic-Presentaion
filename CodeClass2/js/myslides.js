// User slide files, kept in this browser.
let PDF = null,
  task,
  pptxViewer = null,
  imageUrl = null;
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
    if (!/\.(pdf|pptx|png|jpe?g|gif|webp|bmp)$/i.test(f.name)) {
      alert(f.name + ": please choose a PDF, PowerPoint, or slide photo (PNG/JPG/WebP)");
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
  if (/\.(png|jpe?g|gif|webp|bmp)$/i.test(name)) return openImage(name);
  if (/\.pptx$/i.test(name)) return openPptx(name);
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = null;
  pptxViewer = null;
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
  delete $("#show").dataset.pptxViewer;
  $("#show")
    .requestFullscreen?.()
    .catch(() => {});
  at = 0;
  slide(0);
}
async function openImage(name) {
  const f = await store("readonly", (s) => s.get(name));
  if (!f) return alert("Could not find that image. Please add it again.");
  PDF = null;
  pptxViewer = null;
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = URL.createObjectURL(f);
  const show = $("#show");
  show.hidden = false;
  delete show.dataset.pptxViewer;
  show.innerHTML = `<img class="slide-photo" alt="${esc(name)}" src="${imageUrl}"><div class="bar"><button class="p" onclick="finishPresentation()">Finished? Continue to activities →</button><button onclick="quit()">✕ Exit</button></div>`;
  show.requestFullscreen?.().catch(() => {});
}
async function openPptx(name) {
  if (!window.PPTXjs?.PptxViewer)
    return alert("PPTX viewer could not load. Check your Internet connection and try again.");
  try {
    const f = await store("readonly", (s) => s.get(name));
    if (!f) return alert("Could not find that presentation. Please add it again.");
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    imageUrl = null;
    PDF = null;
    $("#show").hidden = false;
    $("#show").dataset.pptxViewer = "true";
    $("#show").innerHTML = "";
    pptxViewer = new PPTXjs.PptxViewer("#show", {
      mode: "slideshow",
      scale: "contain",
    });
    await pptxViewer.load(f);
    const exit = document.createElement("button");
    exit.textContent = "✕ Exit";
    exit.style.cssText = "position:absolute;top:12px;right:12px;z-index:2";
    exit.onclick = () => quit();
    $("#show").append(exit);
    const next = document.createElement("button");
    next.textContent = "Finished? Continue to activities →";
    next.className = "p";
    next.style.cssText = "position:absolute;top:12px;left:12px;z-index:2";
    next.onclick = () => finishPresentation();
    $("#show").append(next);
    $("#show").requestFullscreen?.().catch(() => {});
  } catch (e) {
    pptxViewer = null;
    delete $("#show").dataset.pptxViewer;
    $("#show").hidden = true;
    alert("Could not open this PowerPoint file. It may be damaged or use unsupported features.");
  }
}
const oldSlide = slide,
  oldQuit = quit;
slide = function (i, id) {
  if (!PDF) return oldSlide(i, id);
  if (i >= PDF.numPages) return finishPresentation();
  at = Math.max(0, Math.min(PDF.numPages - 1, i));
  $("#show").innerHTML =
    `<canvas></canvas><div class="bar"><button onclick="slide(at-1)" ${at === 0 ? "disabled" : ""}>◀</button>${at + 1}/${PDF.numPages}${at + 1 < PDF.numPages ? `<button onclick="slide(at+1)">▶</button>` : `<button class="p" onclick="finishPresentation()">Finish and continue →</button>`}<button onclick="quit()">✕ Exit</button></div>`;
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
  pptxViewer = null;
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = null;
  delete $("#show").dataset.pptxViewer;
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
    '<h3>Slide របស់ខ្ញុំ</h3><p>Add a PDF, PowerPoint presentation, or a photo of a slide.</p><label class="upload-picker"><input type="file" accept=".pdf,.pptx,.png,.jpg,.jpeg,.gif,.webp,.bmp,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,image/*" multiple aria-label="Choose a PDF, PowerPoint, or slide photo" onchange="addFiles(this.files);this.value=\'\'"><span class="upload-mark" aria-hidden="true">↑</span><span class="upload-copy"><strong>Choose files</strong><small>PDF, PPTX, or slide photos · PNG/JPG/WebP</small></span><span class="upload-action">Browse</span></label>';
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
