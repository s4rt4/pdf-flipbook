// Mengatur path worker
const pdfjsLib = window['pdfjs-dist/build/pdf'];
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js";

const uploadInput = document.getElementById("pdf-upload");
const flipWrapper = document.getElementById("flipbook-wrapper");
const flipContainer = document.getElementById("flipbook");
const currentPageEl = document.getElementById("current-page");
const totalPagesEl = document.getElementById("total-pages");
const jumpInput = document.getElementById("jump-input");
const jumpBtn = document.getElementById("jump-btn");
const zoomInBtn = document.getElementById("zoom-in");
const zoomOutBtn = document.getElementById("zoom-out");
// Referensi screenshotBtn dan selectionBox dihapus

let pdfDoc = null;
let pageFlip = null;
let totalPages = 0;
let zoomLevel = 1;

// Handle upload
uploadInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (file && file.type === "application/pdf") {
    const fileReader = new FileReader();
    fileReader.onload = async function () {
      const typedarray = new Uint8Array(this.result);
      pdfDoc = await pdfjsLib.getDocument(typedarray).promise;
      totalPages = pdfDoc.numPages;
      totalPagesEl.textContent = totalPages;

      // Reset zoom saat upload file baru
      zoomLevel = 1;
      flipContainer.style.transform = `scale(${zoomLevel})`;

      await renderFlipbook();
    };
    fileReader.readAsArrayBuffer(file);
  }
});

// Render PDF pages into flipbook
async function renderFlipbook() {
  // Hapus instance lama jika ada
  if (pageFlip) {
    pageFlip.destroy();
    pageFlip = null;
  }
  flipContainer.innerHTML = "";
  const pageElements = [];

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    
    // --- PERBAIKAN TAMBAHAN UNTUK CANVAS ---
    // Ini memastikan canvas mengisi div .page
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    // ----------------------------------------

    const ctx = canvas.getContext("2d");
    await page.render({ canvasContext: ctx, viewport }).promise;

    const pageDiv = document.createElement("div");
    pageDiv.classList.add("page"); // Ini sudah ada di file Anda & benar
    pageDiv.appendChild(canvas);
    pageElements.push(pageDiv);
  }

  // Init StPageFlip
  pageFlip = new St.PageFlip(flipContainer, {
    width: 600,
    height: 800,
    // size: "stretch", // <-- DIHAPUS untuk memperbaiki bug tampilan kecil
    showCover: false, // <-- DIKEMBALIKAN sesuai permintaan Anda
    mobileScrollSupport: false,
  });

  pageFlip.loadFromHTML(pageElements);

  pageFlip.on("flip", (e) => {
    currentPageEl.textContent = e.data + 1;
  });

  currentPageEl.textContent = 1;
}

// Jump to page
jumpBtn.addEventListener("click", () => {
  if (!pageFlip) return; // Pengaman jika pageFlip belum ada
  const pageNum = parseInt(jumpInput.value);
  if (!isNaN(pageNum) && pageNum > 0 && pageNum <= totalPages) {
    pageFlip.flip(pageNum - 1);
  }
});

// Zoom controls
zoomInBtn.addEventListener("click", () => {
  zoomLevel += 0.2;
  flipContainer.style.transform = `scale(${zoomLevel})`;
  flipContainer.style.transformOrigin = "center center";
});

zoomOutBtn.addEventListener("click", () => {
  if (zoomLevel > 0.4) {
    zoomLevel -= 0.2;
    flipContainer.style.transform = `scale(${zoomLevel})`;
    flipContainer.style.transformOrigin = "center center";
  }
});

// --- BLOK KODE SCREENSHOT & NAVIGASI PANAH DIHAPUS ---