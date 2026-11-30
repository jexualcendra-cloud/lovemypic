/**
 * LoveMyPic - 100% Client-Side Image Processing Engine
 * Capabilities:
 * 1. Compress Image (Smart quality control via HTML5 Canvas & browser-image-compression fallback)
 * 2. Convert to WebP / JPG / PNG
 * 3. Resize Image (By Max Width/Height in px or Percentage, preserving aspect ratio)
 * 4. Batch ZIP generation using JSZip
 */

class LoveMyPicApp {
  constructor() {
    const defaultTool = document.body.dataset.defaultTool || "compress";
    this.activeTool = defaultTool; // 'compress' | 'convert' | 'resize'
    this.items = []; // Array of { id, file, originalUrl, originalSize, width, height, processedBlob, processedUrl, processedSize, outWidth, outHeight, outputExt, status }
    this.counter = 0;
    this.processingVersion = 0;

    this.initDOMReferences();
    this.syncInitialControls();
    this.bindEvents();
    this.setTool(defaultTool);

    if (document.body.dataset.defaultFormat && this.formatSelect) {
      this.formatSelect.value = document.body.dataset.defaultFormat;
    }
  }

  syncInitialControls() {
    // Explicitly enforce 80% default quality on startup to match "Recommended: 80%"
    if (this.qualityInput) {
      this.qualityInput.value = "80";
    }
    if (this.qualityValueLabel) {
      this.qualityValueLabel.textContent = "80%";
    }
  }

  initDOMReferences() {
    // Tool navigation tabs
    this.toolButtons = document.querySelectorAll("[data-tool-btn]");

    // Hero dynamic texts
    this.heroBadge = document.getElementById("hero-badge");
    this.heroTitle = document.getElementById("hero-title");
    this.heroSubtitle = document.getElementById("hero-subtitle");

    // Control Panels
    this.qualityControlBox = document.getElementById("ctrl-box-quality");
    this.formatControlBox = document.getElementById("ctrl-box-format");
    this.resizeControlBox = document.getElementById("ctrl-box-resize");

    // Inputs
    this.qualityInput = document.getElementById("input-quality");
    this.qualityValueLabel = document.getElementById("label-quality-val");
    this.formatSelect = document.getElementById("select-format");
    this.resizeModeSelect = document.getElementById("select-resize-mode");
    this.resizeDimensionsGroup = document.getElementById("group-resize-dimensions");
    this.resizePercentGroup = document.getElementById("group-resize-percent");
    this.maxWidthInput = document.getElementById("input-max-width");
    this.maxHeightInput = document.getElementById("input-max-height");
    this.scalePercentInput = document.getElementById("input-scale-percent");
    this.scalePercentLabel = document.getElementById("label-scale-val");
    this.reprocessBtn = document.getElementById("btn-reprocess");

    // Dropzone & File Input
    this.dropzone = document.getElementById("dropzone-area");
    this.fileInput = document.getElementById("file-input");
    this.selectFilesBtn = document.getElementById("btn-select-files");
    this.addMoreBtn = document.getElementById("btn-add-more");
    this.clearAllBtn = document.getElementById("btn-clear-all");
    this.downloadZipBtn = document.getElementById("btn-download-zip");

    // Results section
    this.resultsContainer = document.getElementById("results-section");
    this.imageListEl = document.getElementById("image-list");
    this.totalSavingsBadge = document.getElementById("total-savings-badge");
  }

  bindEvents() {
    // Tool Switcher
    this.toolButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const tool = btn.getAttribute("data-tool-btn");
        this.setTool(tool);
      });
    });

    // Quality slider live update
    if (this.qualityInput) {
      this.qualityInput.addEventListener("input", () => {
        this.qualityValueLabel.textContent = `${this.qualityInput.value}%`;
      });
      this.qualityInput.addEventListener("change", () => this.reprocessAll());
    }

    // Format select change
    if (this.formatSelect) {
      this.formatSelect.addEventListener("change", () => this.reprocessAll());
    }

    // Resize mode toggle
    if (this.resizeModeSelect) {
      this.resizeModeSelect.addEventListener("change", () => {
        const isPercent = this.resizeModeSelect.value === "percent";
        this.resizeDimensionsGroup.classList.toggle("hidden", isPercent);
        this.resizePercentGroup.classList.toggle("hidden", !isPercent);
        this.reprocessAll();
      });
    }

    // Scale percent slider
    if (this.scalePercentInput) {
      this.scalePercentInput.addEventListener("input", () => {
        this.scalePercentLabel.textContent = `${this.scalePercentInput.value}%`;
      });
      this.scalePercentInput.addEventListener("change", () => this.reprocessAll());
    }

    // Reprocess button
    if (this.reprocessBtn) {
      this.reprocessBtn.addEventListener("click", () => this.reprocessAll());
    }

    // Dimension inputs Enter or Blur
    [this.maxWidthInput, this.maxHeightInput].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener("change", () => this.reprocessAll());
    });

    // File Selection & Drag-and-Drop
    if (this.selectFilesBtn) {
      this.selectFilesBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.fileInput.click();
      });
    }

    if (this.addMoreBtn) {
      this.addMoreBtn.addEventListener("click", () => this.fileInput.click());
    }

    if (this.dropzone) {
      this.dropzone.addEventListener("click", () => this.fileInput.click());

      ["dragenter", "dragover"].forEach((evt) => {
        this.dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.dropzone.classList.add("dropzone-active");
        });
      });

      ["dragleave", "drop"].forEach((evt) => {
        this.dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.dropzone.classList.remove("dropzone-active");
        });
      });

      this.dropzone.addEventListener("drop", (e) => {
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          this.handleFiles(files);
        }
      });
    }

    if (this.fileInput) {
      this.fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files.length > 0) {
          this.handleFiles(e.target.files);
          this.fileInput.value = "";
        }
      });
    }

    // Clear all
    if (this.clearAllBtn) {
      this.clearAllBtn.addEventListener("click", () => this.clearAll());
    }

    // Download all as ZIP
    if (this.downloadZipBtn) {
      this.downloadZipBtn.addEventListener("click", () => this.downloadAllZip());
    }

    // Re-render dynamic labels when language changes
    if (window.i18n) {
      window.i18n.onChange(() => {
        this.updateHeroCopy();
        this.renderList();
      });
    }
  }

  setTool(tool) {
    this.activeTool = tool;

    // Highlight active nav tab
    this.toolButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-tool-btn") === tool;
      if (isMatch) {
        btn.className =
          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-[#E5322D] text-white shadow-sm transition-all";
      } else {
        btn.className =
          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-[#E5322D] hover:bg-red-50/60 transition-all";
      }
    });

    // Configure defaults per tool mode
    if (tool === "compress") {
      this.formatSelect.value = "auto";
      this.resizeControlBox.classList.add("hidden");
    } else if (tool === "convert") {
      this.formatSelect.value = "image/webp";
      this.resizeControlBox.classList.add("hidden");
    } else if (tool === "resize") {
      this.resizeControlBox.classList.remove("hidden");
    }

    this.updateHeroCopy();

    if (this.items.length > 0) {
      this.reprocessAll();
    }
  }

  updateHeroCopy() {
    if (!window.i18n) return;
    if (document.body.dataset.page && document.body.dataset.page !== "home") return;
    const t = (k) => window.i18n.t(k);

    if (this.activeTool === "compress") {
      this.heroBadge.textContent = t("hero_badge_compress");
      this.heroTitle.innerHTML = t("hero_title_compress");
      this.heroSubtitle.textContent = t("hero_sub_compress");
    } else if (this.activeTool === "convert") {
      this.heroBadge.textContent = t("hero_badge_convert");
      this.heroTitle.innerHTML = t("hero_title_convert");
      this.heroSubtitle.textContent = t("hero_sub_convert");
    } else if (this.activeTool === "resize") {
      this.heroBadge.textContent = t("hero_badge_resize");
      this.heroTitle.innerHTML = t("hero_title_resize");
      this.heroSubtitle.textContent = t("hero_sub_resize");
    }
  }

  async handleFiles(fileList) {
    const validMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    const incomingFiles = Array.from(fileList).filter((file) =>
      validMimeTypes.includes(file.type.toLowerCase()) || /\.(jpe?g|png|webp)$/i.test(file.name)
    );

    if (incomingFiles.length === 0) return;

    const newEntries = [];
    for (const file of incomingFiles) {
      const id = `img_${++this.counter}_${Date.now()}`;
      const originalUrl = URL.createObjectURL(file);
      const entry = {
        id,
        file,
        name: file.name,
        originalUrl,
        originalSize: file.size,
        width: 0,
        height: 0,
        processedBlob: null,
        processedUrl: null,
        processedSize: 0,
        outWidth: 0,
        outHeight: 0,
        outputExt: "",
        status: "processing"
      };
      this.items.push(entry);
      newEntries.push(entry);
    }

    this.resultsContainer.classList.remove("hidden");
    this.renderList();

    // Process each image on client side
    for (const entry of newEntries) {
      await this.processSingleItem(entry);
      this.renderList();
    }
  }

  async processSingleItem(item) {
    try {
      item.status = "processing";
      const img = await this.loadImageElement(item.originalUrl);
      item.width = img.naturalWidth || img.width;
      item.height = img.naturalHeight || img.height;

      // 1. Determine Target Dimensions
      let targetW = item.width;
      let targetH = item.height;

      if (this.activeTool === "resize") {
        const mode = this.resizeModeSelect ? this.resizeModeSelect.value : "dimensions";
        if (mode === "percent") {
          const scale = Math.max(5, Math.min(200, parseInt(this.scalePercentInput.value, 10) || 50)) / 100;
          targetW = Math.max(1, Math.round(item.width * scale));
          targetH = Math.max(1, Math.round(item.height * scale));
        } else {
          const maxW = parseInt(this.maxWidthInput.value, 10) || 1920;
          const maxH = parseInt(this.maxHeightInput.value, 10) || 1080;
          const ratio = Math.min(maxW / item.width, maxH / item.height, 1);
          targetW = Math.max(1, Math.round(item.width * ratio));
          targetH = Math.max(1, Math.round(item.height * ratio));
        }
      }

      // 2. Determine Target MIME Format
      const selectedFormat = this.formatSelect ? this.formatSelect.value : "auto";
      let outputMime = item.file.type || "image/jpeg";

      if (selectedFormat !== "auto") {
        outputMime = selectedFormat;
      } else if (this.activeTool === "convert") {
        outputMime = "image/webp";
      }

      // For PNG compression when user leaves format on "auto", WebP or smart Canvas quantization is handled:
      const quality = Math.max(0.1, Math.min(1, (parseInt(this.qualityInput.value, 10) || 80) / 100));

      // 3. Render onto HTML5 Canvas
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");

      // Fill white background if converting transparent PNG/WebP to JPEG
      if (outputMime === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetW, targetH);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, targetW, targetH);

      let blob = await new Promise((resolve) => canvas.toBlob(resolve, outputMime, quality));

      // If PNG is selected and quality < 100, use browser-image-compression if available or fallback
      if (
        outputMime === "image/png" &&
        window.imageCompression &&
        this.activeTool === "compress" &&
        blob.size >= item.originalSize
      ) {
        try {
          const compressedFile = await window.imageCompression(item.file, {
            maxSizeMB: Math.max(0.05, (item.originalSize / (1024 * 1024)) * quality),
            maxWidthOrHeight: Math.max(targetW, targetH),
            useWebWorker: true
          });
          if (compressedFile && compressedFile.size < blob.size) {
            blob = compressedFile;
          }
        } catch (_) {
          // Keep canvas blob if worker fails
        }
      }

      // Prevent file size inflation ONLY in 'compress' mode when output format equals the original format
      const normalizedOrigMime = item.file.type === "image/jpg" ? "image/jpeg" : item.file.type;
      const normalizedOutMime = outputMime === "image/jpg" ? "image/jpeg" : outputMime;
      const sameFormat = normalizedOutMime === normalizedOrigMime;

      if (this.activeTool === "compress" && sameFormat && blob.size > item.originalSize) {
        blob = item.file;
      }

      if (item.processedUrl) {
        URL.revokeObjectURL(item.processedUrl);
      }

      item.processedBlob = blob;
      item.processedUrl = URL.createObjectURL(blob);
      item.processedSize = blob.size;
      item.outWidth = targetW;
      item.outHeight = targetH;
      item.outputExt = this.getExtensionFromMime(outputMime);
      item.status = "done";
    } catch (err) {
      console.error("Image processing error:", err);
      item.status = "error";
    }
  }

  async reprocessAll() {
    if (this.items.length === 0) return;
    const currentVersion = ++this.processingVersion;

    for (const item of this.items) {
      item.status = "processing";
    }
    this.renderList();

    for (const item of this.items) {
      if (currentVersion !== this.processingVersion) return;
      await this.processSingleItem(item);
      if (currentVersion !== this.processingVersion) return;
      this.renderList();
    }
  }

  loadImageElement(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = url;
    });
  }

  getExtensionFromMime(mime) {
    switch (mime) {
      case "image/webp":
        return "webp";
      case "image/png":
        return "png";
      case "image/jpeg":
      case "image/jpg":
      default:
        return "jpg";
    }
  }

  getOutputFilename(item) {
    const baseName = item.name.replace(/\.[^/.]+$/, "");
    return `${baseName}-lovemypic.${item.outputExt || "jpg"}`;
  }

  formatBytes(bytes) {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  }

  removeItem(id) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx !== -1) {
      const item = this.items[idx];
      if (item.originalUrl) URL.revokeObjectURL(item.originalUrl);
      if (item.processedUrl) URL.revokeObjectURL(item.processedUrl);
      this.items.splice(idx, 1);
    }
    if (this.items.length === 0) {
      this.resultsContainer.classList.add("hidden");
    } else {
      this.renderList();
    }
  }

  clearAll() {
    this.items.forEach((item) => {
      if (item.originalUrl) URL.revokeObjectURL(item.originalUrl);
      if (item.processedUrl) URL.revokeObjectURL(item.processedUrl);
    });
    this.items = [];
    this.resultsContainer.classList.add("hidden");
  }

  async downloadAllZip() {
    // Smartlink Adsterra trigger (once per session)
    if (typeof triggerAdsterraDirectLink === "function") {
      triggerAdsterraDirectLink();
    }

    const readyItems = this.items.filter((i) => i.status === "done" && i.processedBlob);
    if (readyItems.length === 0 || !window.JSZip) return;

    const t = (k) => (window.i18n ? window.i18n.t(k) : k);
    this.downloadZipBtn.disabled = true;
    this.downloadZipBtn.innerHTML = `<span class="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></span> ZIP...`;

    try {
      const zip = new window.JSZip();
      readyItems.forEach((item) => {
        zip.file(this.getOutputFilename(item), item.processedBlob);
      });

      const content = await zip.generateAsync({ type: "blob" });
      const zipUrl = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = zipUrl;
      a.download = `lovemypic-optimized-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(zipUrl);
    } finally {
      this.downloadZipBtn.disabled = false;
      this.downloadZipBtn.innerHTML = `
        <svg class="w-4 h-4 text-[#E5322D]" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
        <span data-i18n="btn_download_zip">${t("btn_download_zip")}</span>
      `;
    }
  }

  renderList() {
    if (!this.imageListEl) return;
    const t = (k) => (window.i18n ? window.i18n.t(k) : k);

    let totalOriginal = 0;
    let totalProcessed = 0;
    let readyCount = 0;

    this.imageListEl.innerHTML = this.items
      .map((item) => {
        totalOriginal += item.originalSize;
        totalProcessed += item.status === "done" ? item.processedSize : item.originalSize;
        if (item.status === "done" && item.processedBlob) readyCount++;

        const diff = item.originalSize - (item.processedSize || item.originalSize);
        const rawPercent = item.originalSize > 0 ? Math.round((diff / item.originalSize) * 100) : 0;

        let badgeHtml = "";
        if (item.status === "processing") {
          badgeHtml = `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                 <span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                 ${t("status_processing")}
               </span>`;
        } else if (rawPercent >= 0) {
          badgeHtml = `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                 -${rawPercent}%
               </span>`;
        } else {
          badgeHtml = `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
                 +${Math.abs(rawPercent)}%
               </span>`;
        }

        const outFilename = this.getOutputFilename(item);

        return `
          <div class="animate-fade-in flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3.5 bg-white rounded-xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all">
            <!-- Thumbnail & File Details -->
            <div class="flex items-center gap-3.5 min-w-0 w-full sm:w-auto">
              <div class="relative w-14 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                <img src="${item.processedUrl || item.originalUrl}" alt="${item.name}" class="w-full h-full object-cover" />
                <span class="absolute bottom-0 right-0 bg-slate-900/80 text-white text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-tl">
                  ${item.outputExt || "img"}
                </span>
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-sm font-bold text-slate-800 truncate" title="${outFilename}">${outFilename}</p>
                <div class="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                  <span class="line-through text-slate-400">${this.formatBytes(item.originalSize)}</span>
                  <span class="text-slate-300">→</span>
                  <span class="font-bold text-slate-800">${item.status === "done" ? this.formatBytes(item.processedSize) : "..."}</span>
                  ${
                    item.outWidth
                      ? `<span class="text-[11px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">${item.outWidth}×${item.outHeight}px</span>`
                      : ""
                  }
                </div>
              </div>
            </div>

            <!-- Savings Badge & Actions -->
            <div class="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              ${badgeHtml}

              <div class="flex items-center gap-2">
                ${
                  item.status === "done"
                    ? `<a href="${item.processedUrl}" download="${outFilename}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#E5322D] hover:bg-[#C8231E] text-white shadow-xs transition-all">
                         <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                         </svg>
                         ${t("btn_download_single")}
                       </a>`
                    : ""
                }
                <button type="button" onclick="window.loveMyPicApp.removeItem('${item.id}')" class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Remove">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Update overall savings counter
    const totalSavedBytes = Math.max(0, totalOriginal - totalProcessed);
    const totalSavedPercent =
      totalOriginal > 0 ? Math.max(0, Math.round((totalSavedBytes / totalOriginal) * 100)) : 0;

    if (this.totalSavingsBadge) {
      this.totalSavingsBadge.innerHTML = `${t("results_saved_total")} <strong class="text-emerald-700">${this.formatBytes(
        totalSavedBytes
      )} (-${totalSavedPercent}%)</strong>`;
    }

    if (this.downloadZipBtn) {
      this.downloadZipBtn.disabled = readyCount === 0;
      this.downloadZipBtn.classList.toggle("opacity-50", readyCount === 0);
      this.downloadZipBtn.classList.toggle("cursor-not-allowed", readyCount === 0);
    }
  }
}

/**
 * Adsterra Direct Link (Smartlink) Trigger
 * Opens the monetization link in a new tab exactly once per session
 * on user download actions without interrupting or delaying file downloads.
 */
function triggerAdsterraDirectLink() {
  try {
    const DIRECT_LINK_KEY = "lovemypic_direct_link_opened";
    if (!sessionStorage.getItem(DIRECT_LINK_KEY)) {
      sessionStorage.setItem(DIRECT_LINK_KEY, "true");
      window.open(
        "https://asiafilm.org/4/bba786988ca90bd96b703962591547b4",
        "_blank",
        "noopener"
      );
    }
  } catch (err) {
    // Graceful fallback for restricted browsing modes or blocked storage
  }
}
window.triggerAdsterraDirectLink = triggerAdsterraDirectLink;

document.addEventListener("DOMContentLoaded", () => {
  if (window.i18n) {
    window.i18n.init();
  }
  if (document.getElementById("dropzone-area")) {
    window.loveMyPicApp = new LoveMyPicApp();
  }

  // Delegated listener for download triggers (single image, ZIP, QR code PNG/SVG, etc.)
  document.addEventListener("click", (e) => {
    const downloadEl = e.target.closest(
      'a[download], [download], #btn-download-zip, [data-download-trigger], .btn-download, .download-trigger'
    );
    if (downloadEl) {
      triggerAdsterraDirectLink();
    }
  });
});
