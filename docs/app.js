/* Cell Morphology & Fluorescence Analyzer — Browser Computer-Vision Engine */

const I18N = {
  tr: {
    subtitle: "Çok Kanallı Floresan & Aydınlık Alan Bilgisayarlı Görü Mikroskopi Stüdyosu",
    dlPng: "🖼️ İşaretli PNG",
    dlCsv: "📊 Hücre CSV",
    dlPdf: "📄 Lab Raporu",
    sampleLabel: "Mikroskopi Örnek Slaytı",
    channelLabel: "Görüntüleme Kanalı",
    viewLabel: "Görselleştirme Katmanı",
    uploadLabel: "Kendi Görüntünü Yükle (Tekli / Toplu)",
    uploadSingle: "📁 Görüntü Aç",
    uploadBatch: "📦 Toplu Analiz",
    watershedLabel: "Mesafe-Dönüşümü Hücre Ayırma",
    minAreaLabel: "Min Hücre Alanı (px²)",
    circLabel: "Sağlıklı Dairesellik Eşiği",
    sensLabel: "Kanal Yoğunluk Eşiği",
    kpiTotal: "Toplam Hücre",
    kpiHealthy: "Düzenli (Sağlıklı)",
    kpiAtypical: "Atipik (Deforme)",
    kpiCirc: "Ortalama Dairesellik",
    kpiArea: "Ortalama Hücre Alanı",
    tabViewer: "1. İnteraktif Mikroskopi Sahnesi",
    tabAnalytics: "2. Morfometri Grafikleri & Tablo",
    tabBatch: "3. Toplu Görüntü Kuyruğu",
    tabHistory: "4. Deney Geçmişi",
    stageTitle: "Gerçek Zamanlı Segmentasyon Görüntüleyici",
    stageHint: "Herhangi bir numaralı hücreye tıklayıp morfometrisini incele. Bölünmüş modda kaydırıcı ile ham ve segmentli görüntüyü kıyasla.",
    saveRun: "💾 Kaydet",
    rawLabel: "Ham Slayt",
    segLabel: "Segmentli Katman",
    inspectorTitle: "Seçili Hücre İnceleyici",
    inspectorEmpty: "Ayrıntılı geometrisini görmek için sahnedeki bir hücreye tıkla.",
    quickDistTitle: "Popülasyon Dairesellik Dağılımı",
    legHealthy: "Düzenli (Sağlıklı)",
    legAtypical: "Atipik (Deforme)",
    scatterTitle: "Alan (px²) — Dairesellik Fenotip Haritası",
    scatterSub: "Kesikli çizgi sağlıklı ve atipik hücre morfolojisini ayıran dairesellik eşiğini gösterir.",
    solidityTitle: "Katılık (Solidity) — En/Boy Oranı Profili",
    soliditySub: "Zar kabarmasını (düşük solidity) ve hücresel uzamayı (yüksek en/boy oranı) tespit eder.",
    tableTitle: "Hücre Bazlı Kantitatif Morfometri Tablosu",
    batchTitle: "Çoklu Görüntü Toplu Mikroskopi İşlemcisi",
    batchSub: "Birden fazla mikroskopi görüntüsü seçin veya 4 slaytlık hazır testi çalıştırıp birleştirilmiş CSV dosyalarını indirin.",
    runDemoBatch: "⚡ 4 Slayt Testini Çalıştır",
    batchSumCsv: "⬇ summary_per_image.csv",
    batchCellsCsv: "⬇ all_cells_detailed.csv",
    histTitle: "Kayıtlı Deney Geçmişi (Yerel Tarayıcı Belleği)",
    histSub: "Analiz ettiğiniz slaytları, kanal ayarlarını ve sağlıklı/atipik oranlarını kaydeder.",
    clearHist: "🗑 Temizle",
  },
  en: {
    subtitle: "Multi-Channel Fluorescence & Brightfield Computer Vision Microscopy Studio",
    dlPng: "🖼️ Annotated PNG",
    dlCsv: "📊 Cells CSV",
    dlPdf: "📄 Lab Report",
    sampleLabel: "Microscopy Sample Slide",
    channelLabel: "Imaging Channel",
    viewLabel: "Visualization Layer",
    uploadLabel: "Upload Own Slides (Single or Batch)",
    uploadSingle: "📁 Open Image",
    uploadBatch: "📦 Batch Folder / Multi",
    watershedLabel: "Distance-Transform Separation",
    minAreaLabel: "Min Cell Area (px²)",
    circLabel: "Healthy Circularity Cutoff",
    sensLabel: "Channel Intensity Threshold",
    kpiTotal: "Total Cells",
    kpiHealthy: "Regular (Healthy)",
    kpiAtypical: "Atypical (Deformed)",
    kpiCirc: "Mean Circularity",
    kpiArea: "Mean Cell Area",
    tabViewer: "1. Interactive Microscopy Stage",
    tabAnalytics: "2. Morphometry Plots & Table",
    tabBatch: "3. Batch Multi-Image Queue",
    tabHistory: "4. Experiment History",
    stageTitle: "Real-Time Segmentation Viewport",
    stageHint: "Click any numbered cell to inspect its morphometrics. In Split mode, drag the divider to compare Raw vs. Segmented.",
    saveRun: "💾 Log Run",
    rawLabel: "Raw Slide",
    segLabel: "Segmented Overlay",
    inspectorTitle: "Selected Cell Inspector",
    inspectorEmpty: "Click a detected cell on the microscopy viewport to inspect its exact geometry.",
    quickDistTitle: "Population Circularity Distribution",
    legHealthy: "Regular (Healthy)",
    legAtypical: "Atypical (Deformed)",
    scatterTitle: "Area (px²) vs. Circularity Phenotype Map",
    scatterSub: "Dashed line shows the circularity cutoff classifying Healthy vs. Atypical cellular morphology.",
    solidityTitle: "Solidity vs. Aspect Ratio Profile",
    soliditySub: "Identifies membrane blebbing (low solidity) and nuclear/cytoplasmic elongation (high aspect ratio).",
    tableTitle: "Per-Cell Quantitative Morphometrics",
    batchTitle: "Multi-Image Batch Microscopy Processor",
    batchSub: "Select multiple microscopy slides (or run the built-in 4-slide benchmark) to compute per-image population statistics and export unified CSV datasets.",
    runDemoBatch: "⚡ Run 4-Slide Benchmark",
    batchSumCsv: "⬇ summary_per_image.csv",
    batchCellsCsv: "⬇ all_cells_detailed.csv",
    histTitle: "Saved Experiment Log (Local Browser Storage)",
    histSub: "Tracks your analyzed microscopy slides, channel settings, and healthy/atypical morphology ratios across sessions.",
    clearHist: "🗑 Clear Log",
  },
};

const CHANNEL_META = {
  gfp: { label: "GFP / FITC (Green)", stroke: "#10b981" },
  dapi: { label: "DAPI / Hoechst (Blue)", stroke: "#38bdf8" },
  rfp: { label: "RFP / Texas Red (Red)", stroke: "#f43f5e" },
  brightfield: { label: "Brightfield / Phase-Contrast", stroke: "#2dd4bf" },
};

const HISTORY_KEY = "cell_morph_lab_history_v2";
const $ = (id) => document.getElementById(id);

const state = {
  lang: "tr",
  slideName: "hucre.jpg",
  sourceCanvas: document.createElement("canvas"),
  lastResult: null,
  selectedCellId: null,
  splitPercent: 50,
  batchSummary: [],
  batchAllCells: [],
};

/* ---------------- PIXEL-LEVEL COMPUTER VISION ENGINE ---------------- */

function rgbToOpenCvHsv(r, g, b) {
  const rf = r / 255, gf = g / 255, bf = b / 255;
  const max = Math.max(rf, gf, bf);
  const min = Math.min(rf, gf, bf);
  const d = max - min;
  let h = 0;
  if (d > 1e-6) {
    if (max === rf) h = 60 * (((gf - bf) / d) % 6);
    else if (max === gf) h = 60 * ((bf - rf) / d + 2);
    else h = 60 * ((rf - gf) / d + 4);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : (d / max) * 255;
  const v = max * 255;
  return [h * 0.5, s, v]; // OpenCV H: 0..179
}

function morphOpen3x3(mask, w, h) {
  const eroded = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const i = row + x;
      if (
        mask[i] && mask[i - 1] && mask[i + 1] &&
        mask[i - w] && mask[i + w] &&
        mask[i - w - 1] && mask[i - w + 1] &&
        mask[i + w - 1] && mask[i + w + 1]
      ) {
        eroded[i] = 1;
      }
    }
  }
  const opened = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      if (eroded[row + x]) {
        for (let dy = -1; dy <= 1; dy++) {
          const r2 = (y + dy) * w;
          opened[r2 + x - 1] = 1;
          opened[r2 + x] = 1;
          opened[r2 + x + 1] = 1;
        }
      }
    }
  }
  return opened;
}

function chamferDistanceTransform(mask, w, h) {
  const dist = new Float32Array(w * h);
  const INF = 1e6;
  for (let i = 0; i < w * h; i++) dist[i] = mask[i] ? INF : 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!mask[i]) continue;
      let d = dist[i];
      if (x > 0) d = Math.min(d, dist[i - 1] + 1.0);
      if (y > 0) {
        d = Math.min(d, dist[i - w] + 1.0);
        if (x > 0) d = Math.min(d, dist[i - w - 1] + 1.414);
        if (x < w - 1) d = Math.min(d, dist[i - w + 1] + 1.414);
      }
      dist[i] = d;
    }
  }

  let maxD = 0;
  for (let y = h - 1; y >= 0; y--) {
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (!mask[i]) continue;
      let d = dist[i];
      if (x < w - 1) d = Math.min(d, dist[i + 1] + 1.0);
      if (y < h - 1) {
        d = Math.min(d, dist[i + w] + 1.0);
        if (x > 0) d = Math.min(d, dist[i + w - 1] + 1.414);
        if (x < w - 1) d = Math.min(d, dist[i + w + 1] + 1.414);
      }
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) d = Math.min(d, 1.0);
      dist[i] = d;
      if (d > maxD) maxD = d;
    }
  }
  return { dist, maxD };
}

function convexHullArea(points) {
  if (points.length < 3) return points.length;
  const pts = points.slice().sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  const hull = lower.concat(upper);
  if (hull.length < 3) return points.length;
  let area2 = 0;
  for (let i = 0; i < hull.length; i++) {
    const [x1, y1] = hull[i];
    const [x2, y2] = hull[(i + 1) % hull.length];
    area2 += x1 * y2 - x2 * y1;
  }
  return Math.abs(area2) * 0.5;
}

function segmentCanvas(srcCanvas, opts) {
  const t0 = performance.now();
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const ctx = srcCanvas.getContext("2d", { willReadFrequently: true });
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  const { channel, watershedRatio, minAreaPx, circThreshold, sensThresh } = opts;
  const rawMask = new Uint8Array(w * h);

  if (channel === "brightfield") {
    const gray = new Float32Array(w * h);
    let mean = 0;
    for (let i = 0; i < w * h; i++) {
      const g = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
      gray[i] = g;
      mean += g;
    }
    mean /= (w * h);
    // Detect dark cell interiors + Sobel edge rims relative to background luminance
    const delta = Math.max(12, sensThresh * 0.48);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const gx =
          -gray[i - w - 1] + gray[i - w + 1] -
          2 * gray[i - 1] + 2 * gray[i + 1] -
          gray[i + w - 1] + gray[i + w + 1];
        const gy =
          -gray[i - w - 1] - 2 * gray[i - w] - gray[i - w + 1] +
          gray[i + w - 1] + 2 * gray[i + w] + gray[i + w + 1];
        const grad = Math.hypot(gx, gy);
        if (gray[i] < mean - delta || grad > sensThresh * 1.4) {
          rawMask[i] = 1;
        }
      }
    }
  } else {
    const satMin = Math.max(30, sensThresh * 0.85);
    const valMin = sensThresh;
    for (let i = 0; i < w * h; i++) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
      const [hue, sat, val] = rgbToOpenCvHsv(r, g, b);
      if (sat < satMin || val < valMin) continue;
      if (channel === "gfp" && hue >= 34 && hue <= 88) rawMask[i] = 1;
      else if (channel === "dapi" && hue >= 100 && hue <= 156) rawMask[i] = 1;
      else if (channel === "rfp" && (hue <= 12 || hue >= 158)) rawMask[i] = 1;
    }
  }

  const opened = morphOpen3x3(rawMask, w, h);
  const { dist, maxD } = chamferDistanceTransform(opened, w, h);

  const separated = new Uint8Array(w * h);
  const cut = maxD > 1.5 ? watershedRatio * maxD : 0.5;
  for (let i = 0; i < w * h; i++) {
    if (dist[i] >= cut && opened[i]) separated[i] = 1;
  }

  // BFS Connected Components
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  const cells = [];

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const start = y * w + x;
      if (!separated[start] || visited[start]) continue;

      let head = 0, tail = 0;
      queue[tail++] = start;
      visited[start] = 1;

      let area = 0, sumX = 0, sumY = 0, sumRfu = 0;
      let minX = x, maxX = x, minY = y, maxY = y;
      const borderPts = [];

      while (head < tail) {
        const idx = queue[head++];
        const py = (idx / w) | 0;
        const px = idx - py * w;
        area++;
        sumX += px;
        sumY += py;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;

        const r = d[idx * 4], g = d[idx * 4 + 1], b = d[idx * 4 + 2];
        sumRfu += channel === "gfp" ? g : channel === "dapi" ? b : channel === "rfp" ? r : (r + g + b) / 3;

        let isEdge = false;
        const n4 = [idx - 1, idx + 1, idx - w, idx + w];
        for (let k = 0; k < 4; k++) {
          const nb = n4[k];
          if (nb < 0 || nb >= w * h || !separated[nb]) {
            isEdge = true;
          } else if (!visited[nb]) {
            visited[nb] = 1;
            queue[tail++] = nb;
          }
        }
        if (isEdge) borderPts.push([px, py]);
      }

      if (area < minAreaPx) continue;

      // Calibrated perimeter from boundary pixels (matches Euclidean arc length closely)
      const perimeter = Math.max(4.0, borderPts.length * 1.07);
      const circularity = Math.min(1.0, (4 * Math.PI * area) / (perimeter * perimeter));
      const hullA = Math.max(area, convexHullArea(borderPts));
      const solidity = Math.min(1.0, area / hullA);
      const bw = Math.max(1, maxX - minX + 1);
      const bh = Math.max(1, maxY - minY + 1);
      const aspectRatio = Math.max(bw, bh) / Math.min(bw, bh);
      const status = circularity >= circThreshold ? "Regular (Healthy)" : "Atypical (Deformed)";

      cells.push({
        cell_id: cells.length + 1,
        area_px: Number(area.toFixed(1)),
        perimeter_px: Number(perimeter.toFixed(1)),
        circularity: Number(circularity.toFixed(3)),
        solidity: Number(solidity.toFixed(3)),
        aspect_ratio: Number(aspectRatio.toFixed(2)),
        mean_rfu: Number((sumRfu / area).toFixed(1)),
        centroid_x: Math.round(sumX / area),
        centroid_y: Math.round(sumY / area),
        bbox: [minX, minY, bw, bh],
        borderPts,
        status,
      });
    }
  }

  // Sort cells top-to-bottom, left-to-right for clean numbering
  cells.sort((a, b) => (Math.abs(a.centroid_y - b.centroid_y) > 18 ? a.centroid_y - b.centroid_y : a.centroid_x - b.centroid_x));
  cells.forEach((c, idx) => { c.cell_id = idx + 1; });

  const total = cells.length;
  const healthy = cells.filter((c) => c.status.startsWith("Regular")).length;
  const atypical = total - healthy;
  const meanArea = total ? cells.reduce((s, c) => s + c.area_px, 0) / total : 0;
  const meanCirc = total ? cells.reduce((s, c) => s + c.circularity, 0) / total : 0;
  const meanSolid = total ? cells.reduce((s, c) => s + c.solidity, 0) / total : 0;
  const meanRfu = total ? cells.reduce((s, c) => s + c.mean_rfu, 0) / total : 0;

  return {
    width: w,
    height: h,
    channel,
    elapsedMs: Math.round(performance.now() - t0),
    total_cells: total,
    healthy_count: healthy,
    atypical_count: atypical,
    mean_area_px: Number(meanArea.toFixed(1)),
    mean_circularity: Number(meanCirc.toFixed(3)),
    mean_solidity: Number(meanSolid.toFixed(3)),
    mean_rfu: Number(meanRfu.toFixed(1)),
    cells,
    mask: separated,
    dist,
    maxD,
  };
}

/* ---------------- PROCEDURAL REALISTIC MICROSCOPY SLIDES ---------------- */

function renderSyntheticSlide(kind) {
  const c = state.sourceCanvas;
  c.width = 640;
  c.height = 460;
  const ctx = c.getContext("2d");

  // Deterministic pseudo-random generator
  let seed = kind === "synth_fluor" ? 4242 : 9191;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  if (kind === "synth_fluor") {
    ctx.fillStyle = "#04080f";
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle dark-field background grain
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = `rgba(30,60,80,${0.08 + rand() * 0.12})`;
      ctx.fillRect(rand() * c.width, rand() * c.height, 1.5, 1.5);
    }

    const drawFluorCell = (x, y, rx, ry, angle, rgb, deformed) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      const grad = ctx.createRadialGradient(0, 0, Math.min(rx, ry) * 0.12, 0, 0, Math.max(rx, ry));
      grad.addColorStop(0, `rgba(${rgb}, 0.98)`);
      grad.addColorStop(0.68, `rgba(${rgb}, 0.85)`);
      grad.addColorStop(1, `rgba(${rgb}, 0.0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      if (deformed) {
        ctx.ellipse(0, 0, rx * 1.45, ry * 0.45, 0, 0, Math.PI * 2);
      } else {
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    };

    // 14 GFP cells (including 2 touching doublets + 3 elongated atypical)
    const gfpCenters = [
      [110, 95, 22, 20, false], [148, 102, 20, 19, false], // touching doublet
      [255, 85, 24, 22, false], [380, 95, 21, 20, false],
      [510, 105, 25, 18, true], [145, 220, 23, 21, false],
      [270, 215, 26, 23, false], [312, 224, 21, 20, false], // touching doublet
      [445, 210, 27, 17, true], [545, 255, 22, 21, false],
      [120, 355, 24, 22, false], [260, 365, 25, 18, true],
      [395, 345, 23, 22, false], [515, 375, 21, 19, false],
    ];
    gfpCenters.forEach(([x, y, rx, ry, def]) => drawFluorCell(x, y, rx, ry, rand() * Math.PI, "22, 245, 115", def));

    // 10 DAPI blue nuclei
    for (let i = 0; i < 10; i++) {
      drawFluorCell(75 + (i % 5) * 120 + rand() * 35, 155 + Math.floor(i / 5) * 155 + rand() * 35, 15 + rand() * 5, 14 + rand() * 5, rand() * Math.PI, "48, 128, 255", i % 4 === 0);
    }

    // 8 RFP red marker cells
    for (let i = 0; i < 8; i++) {
      drawFluorCell(90 + (i % 4) * 145 + rand() * 30, 75 + Math.floor(i / 4) * 245 + rand() * 35, 17 + rand() * 6, 16 + rand() * 5, rand() * Math.PI, "250, 52, 85", i % 3 === 0);
    }
  } else {
    // Realistic Phase-Contrast Brightfield Slide
    ctx.fillStyle = "#b9c4cf";
    ctx.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 2400; i++) {
      const v = 175 + Math.floor(rand() * 24);
      ctx.fillStyle = `rgb(${v},${v + 4},${v + 8})`;
      ctx.fillRect(rand() * c.width, rand() * c.height, 2, 2);
    }
    const pts = [
      [100, 95, 26, 24, false], [220, 90, 29, 25, false], [360, 105, 34, 15, true],
      [510, 100, 25, 24, false], [130, 235, 28, 26, false], [295, 225, 27, 25, false],
      [445, 235, 36, 14, true], [555, 245, 24, 23, false], [115, 365, 32, 15, true],
      [265, 365, 27, 25, false], [415, 360, 26, 24, false], [535, 370, 25, 23, false],
    ];
    pts.forEach(([x, y, rx, ry, def]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rand() * Math.PI);
      // Bright phase halo
      ctx.strokeStyle = "rgba(242,248,255,0.8)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + 3, ry + 3, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Dark cellular body
      ctx.fillStyle = "#485461";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      // Nucleus
      ctx.fillStyle = "#2b3540";
      ctx.beginPath();
      ctx.ellipse(rx * 0.1, 0, rx * 0.36, ry * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }
}

function loadImageIntoSource(imgEl, name) {
  const maxDim = 680;
  const scale = Math.min(1, maxDim / Math.max(imgEl.naturalWidth || imgEl.width, imgEl.naturalHeight || imgEl.height));
  const w = Math.max(64, Math.round((imgEl.naturalWidth || imgEl.width) * scale));
  const h = Math.max(64, Math.round((imgEl.naturalHeight || imgEl.height) * scale));
  state.sourceCanvas.width = w;
  state.sourceCanvas.height = h;
  const ctx = state.sourceCanvas.getContext("2d");
  ctx.drawImage(imgEl, 0, 0, w, h);
  state.slideName = name;
  state.selectedCellId = null;
  runCurrentAnalysis();
}

function loadPresetSlide(key) {
  if (key === "hucre" || key === "mitosis") {
    const file = key === "hucre" ? "./samples/hucre.jpg" : "./samples/issue12gfp.jpg";
    const img = new Image();
    img.onload = () => loadImageIntoSource(img, key === "hucre" ? "hucre.jpg (Confocal)" : "issue12gfp.jpg (Mitosis)");
    img.onerror = () => {
      renderSyntheticSlide("synth_fluor");
      state.slideName = "synthetic_fluorescence.png";
      runCurrentAnalysis();
    };
    img.src = file;
  } else {
    renderSyntheticSlide(key);
    state.slideName = key === "synth_fluor" ? "synthetic_fluorescence.png" : "synthetic_brightfield.png";
    if (key === "synth_bf") $("channel-select").value = "brightfield";
    else if ($("channel-select").value === "brightfield") $("channel-select").value = "gfp";
    state.selectedCellId = null;
    runCurrentAnalysis();
  }
}

/* ---------------- RENDERING VIEWPORT & ANALYTICS CHARTS ---------------- */

function getCurrentOptions() {
  return {
    channel: $("channel-select").value,
    watershedRatio: parseFloat($("watershed-slider").value),
    minAreaPx: parseInt($("min-area-slider").value, 10),
    circThreshold: parseFloat($("circ-slider").value),
    sensThresh: parseInt($("sens-slider").value, 10),
  };
}

function runCurrentAnalysis() {
  const opts = getCurrentOptions();
  const res = segmentCanvas(state.sourceCanvas, opts);
  state.lastResult = res;
  if (state.selectedCellId && !res.cells.some((c) => c.cell_id === state.selectedCellId)) {
    state.selectedCellId = null;
  }
  updateKPIs();
  renderViewport();
  renderInspector();
  renderMiniHistogram();
  renderCellsTable();
  renderScatterChart();
  renderSolidityChart();
}

function updateKPIs() {
  const r = state.lastResult;
  if (!r) return;
  const hPct = r.total_cells ? ((r.healthy_count / r.total_cells) * 100).toFixed(1) : "0.0";
  const aPct = r.total_cells ? ((r.atypical_count / r.total_cells) * 100).toFixed(1) : "0.0";

  $("kpi-total").textContent = r.total_cells;
  $("kpi-res").textContent = `${r.width}×${r.height} px • ${r.channel.toUpperCase()}`;
  $("kpi-healthy").textContent = r.healthy_count;
  $("kpi-healthy-pct").textContent = `${hPct}% of population`;
  $("kpi-atypical").textContent = r.atypical_count;
  $("kpi-atypical-pct").textContent = `${aPct}% of population`;
  $("kpi-circ").textContent = r.mean_circularity.toFixed(3);
  $("kpi-solid").textContent = `Solidity ${r.mean_solidity.toFixed(3)}`;
  $("kpi-area").textContent = `${r.mean_area_px} px²`;
  $("kpi-rfu").textContent = `Mean ${r.mean_rfu} RFU`;
  $("perf-badge").textContent = `${r.elapsedMs} ms • ${r.total_cells} cells`;
}

function buildAnnotatedCanvas(res) {
  const off = document.createElement("canvas");
  off.width = res.width;
  off.height = res.height;
  const ctx = off.getContext("2d");
  ctx.drawImage(state.sourceCanvas, 0, 0);

  const chStroke = CHANNEL_META[res.channel].stroke;
  res.cells.forEach((c) => {
    const isSel = c.cell_id === state.selectedCellId;
    const isHealthy = c.status.startsWith("Regular");

    // Draw contour border pixels
    ctx.fillStyle = isSel ? "#facc15" : (isHealthy ? chStroke : "#f43f5e");
    for (let i = 0; i < c.borderPts.length; i++) {
      const [px, py] = c.borderPts[i];
      ctx.fillRect(px, py, isSel ? 2.2 : 1.7, isSel ? 2.2 : 1.7);
    }

    if (isSel) {
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.strokeRect(c.bbox[0] - 4, c.bbox[1] - 4, c.bbox[2] + 8, c.bbox[3] + 8);
    }

    // Crisp ID badge
    ctx.font = "bold 11px monospace";
    const label = String(c.cell_id);
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = "rgba(7, 12, 23, 0.78)";
    ctx.fillRect(c.centroid_x - tw / 2 - 3, c.centroid_y - 7, tw + 6, 14);
    ctx.fillStyle = isSel ? "#fde047" : (isHealthy ? "#34d399" : "#fb7185");
    ctx.fillText(label, c.centroid_x - tw / 2, c.centroid_y + 4);
  });
  return off;
}

function renderViewport() {
  const r = state.lastResult;
  if (!r) return;
  const canvas = $("microscopy-canvas");
  canvas.width = r.width;
  canvas.height = r.height;
  const ctx = canvas.getContext("2d");
  const mode = $("view-mode-select").value;
  $("split-control").classList.toggle("hidden", mode !== "split");

  if (mode === "overlay") {
    ctx.drawImage(buildAnnotatedCanvas(r), 0, 0);
  } else if (mode === "split") {
    const ann = buildAnnotatedCanvas(r);
    const splitX = Math.round((state.splitPercent / 100) * r.width);
    ctx.drawImage(state.sourceCanvas, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, r.width - splitX, r.height);
    ctx.clip();
    ctx.drawImage(ann, 0, 0);
    ctx.restore();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(splitX, 0);
    ctx.lineTo(splitX, r.height);
    ctx.stroke();
  } else if (mode === "mask") {
    const out = ctx.createImageData(r.width, r.height);
    for (let i = 0; i < r.width * r.height; i++) {
      const v = r.mask[i] ? 255 : 0;
      out.data[i * 4] = r.channel === "rfp" ? v : (r.channel === "gfp" ? 0 : v * 0.25);
      out.data[i * 4 + 1] = r.channel === "gfp" ? v : (r.channel === "brightfield" ? v : v * 0.55);
      out.data[i * 4 + 2] = r.channel === "dapi" ? v : (r.channel === "brightfield" ? v * 0.85 : v * 0.45);
      out.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
  } else if (mode === "heatmap") {
    const out = ctx.createImageData(r.width, r.height);
    const inv = r.maxD > 0 ? 1 / r.maxD : 0;
    for (let i = 0; i < r.width * r.height; i++) {
      const t = Math.min(1, r.dist[i] * inv);
      // Viridis/Plasma inspired scientific heatmap
      const R = t === 0 ? 7 : Math.round(255 * Math.min(1, Math.max(0, 1.5 * t - 0.15)));
      const G = t === 0 ? 12 : Math.round(255 * Math.sin(t * Math.PI * 0.88));
      const B = t === 0 ? 23 : Math.round(255 * Math.max(0, 1 - 1.3 * t));
      out.data[i * 4] = R;
      out.data[i * 4 + 1] = G;
      out.data[i * 4 + 2] = B;
      out.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
  }
}

function renderInspector() {
  const r = state.lastResult;
  const cell = r && r.cells.find((c) => c.cell_id === state.selectedCellId);
  const empty = $("inspector-empty");
  const grid = $("inspector-details");
  if (!cell) {
    empty.classList.remove("hidden");
    grid.classList.add("hidden");
    return;
  }
  empty.classList.add("hidden");
  grid.classList.remove("hidden");
  const isGood = cell.status.startsWith("Regular");
  grid.innerHTML = `
    <div class="stat-tile"><span>Cell ID</span><strong>#${cell.cell_id}</strong></div>
    <div class="stat-tile"><span>Morphology</span><strong class="${isGood ? "good" : "bad"}">${cell.status}</strong></div>
    <div class="stat-tile"><span>Area</span><strong>${cell.area_px} px²</strong></div>
    <div class="stat-tile"><span>Perimeter</span><strong>${cell.perimeter_px} px</strong></div>
    <div class="stat-tile"><span>Circularity</span><strong>${cell.circularity.toFixed(3)}</strong></div>
    <div class="stat-tile"><span>Solidity</span><strong>${cell.solidity.toFixed(3)}</strong></div>
    <div class="stat-tile"><span>Aspect Ratio</span><strong>${cell.aspect_ratio.toFixed(2)}</strong></div>
    <div class="stat-tile"><span>Intensity</span><strong>${cell.mean_rfu} RFU</strong></div>
  `;
}

function renderMiniHistogram() {
  const r = state.lastResult;
  const canvas = $("mini-hist-canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const bins = new Array(10).fill(0);
  (r ? r.cells : []).forEach((c) => {
    const idx = Math.min(9, Math.floor(c.circularity * 10));
    bins[idx]++;
  });
  const maxB = Math.max(1, ...bins);
  const pad = { l: 28, r: 10, t: 14, b: 24 };
  const bw = (W - pad.l - pad.r) / 10;
  const cutoff = parseFloat($("circ-slider").value);

  bins.forEach((cnt, i) => {
    const barH = (cnt / maxB) * (H - pad.t - pad.b);
    const x = pad.l + i * bw + 2;
    const y = H - pad.b - barH;
    const mid = (i + 0.5) / 10;
    ctx.fillStyle = mid >= cutoff ? "#10b981" : "#f43f5e";
    ctx.fillRect(x, y, bw - 4, barH);
  });

  // Cutoff dashed vertical line
  const cx = pad.l + cutoff * (W - pad.l - pad.r);
  ctx.strokeStyle = "#facc15";
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, pad.t);
  ctx.lineTo(cx, H - pad.b);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#8ea5c8";
  ctx.font = "10px monospace";
  ctx.fillText("0.0", pad.l, H - 7);
  ctx.fillText("0.5", pad.l + (W - pad.l - pad.r) * 0.45, H - 7);
  ctx.fillText("1.0", W - pad.r - 18, H - 7);
}

function renderScatterChart() {
  const r = state.lastResult;
  const canvas = $("scatter-canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const pad = { l: 48, r: 18, t: 18, b: 36 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  const maxArea = Math.max(200, ...(r ? r.cells.map((c) => c.area_px) : [200])) * 1.1;
  const xOf = (a) => pad.l + (a / maxArea) * pw;
  const yOf = (ci) => pad.t + (1 - Math.min(1, Math.max(0, ci))) * ph;

  ctx.strokeStyle = "#192740";
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (i / 4) * ph;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
  }

  // Threshold dashed line
  const cut = parseFloat($("circ-slider").value);
  ctx.strokeStyle = "#facc15";
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(pad.l, yOf(cut)); ctx.lineTo(W - pad.r, yOf(cut)); ctx.stroke();
  ctx.setLineDash([]);

  (r ? r.cells : []).forEach((c) => {
    const x = xOf(c.area_px), y = yOf(c.circularity);
    const isSel = c.cell_id === state.selectedCellId;
    ctx.fillStyle = c.status.startsWith("Regular") ? "#10b981" : "#f43f5e";
    ctx.beginPath(); ctx.arc(x, y, isSel ? 7 : 4.5, 0, Math.PI * 2); ctx.fill();
    if (isSel) {
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.stroke();
    }
  });

  ctx.fillStyle = "#8ea5c8";
  ctx.font = "11px monospace";
  ctx.fillText("Area (px²)", W / 2 - 30, H - 10);
  ctx.fillText("1.0", 12, pad.t + 6);
  ctx.fillText("0.5", 12, yOf(0.5) + 4);
  ctx.fillText("0.0", 12, H - pad.b + 4);
}

function renderSolidityChart() {
  const r = state.lastResult;
  const canvas = $("solidity-canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const pad = { l: 48, r: 18, t: 18, b: 36 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  const maxAR = Math.max(3.0, ...(r ? r.cells.map((c) => c.aspect_ratio) : [3.0])) * 1.1;
  const xOf = (ar) => pad.l + ((ar - 1) / Math.max(0.5, maxAR - 1)) * pw;
  const yOf = (sol) => pad.t + (1 - Math.min(1, Math.max(0.3, sol))) / 0.7 * ph;

  ctx.strokeStyle = "#192740";
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (i / 4) * ph;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
  }

  (r ? r.cells : []).forEach((c) => {
    const x = xOf(c.aspect_ratio), y = yOf(c.solidity);
    ctx.fillStyle = c.status.startsWith("Regular") ? "#38bdf8" : "#f59e0b";
    ctx.beginPath(); ctx.arc(x, y, c.cell_id === state.selectedCellId ? 7 : 4.5, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = "#8ea5c8";
  ctx.font = "11px monospace";
  ctx.fillText("Aspect Ratio (1.0 = Round)", W / 2 - 75, H - 10);
  ctx.fillText("1.0", 12, pad.t + 6);
  ctx.fillText("0.65", 8, yOf(0.65) + 4);
  ctx.fillText("0.30", 8, H - pad.b + 4);
}

function renderCellsTable() {
  const r = state.lastResult;
  const tbody = $("cells-tbody");
  tbody.innerHTML = "";
  $("table-count").textContent = `${r ? r.cells.length : 0} cells`;
  if (!r) return;

  r.cells.forEach((c) => {
    const tr = document.createElement("tr");
    if (c.cell_id === state.selectedCellId) tr.classList.add("selected-row");
    const isGood = c.status.startsWith("Regular");
    tr.innerHTML = `
      <td class="mono">#${c.cell_id}</td>
      <td class="mono">${c.area_px}</td>
      <td class="mono">${c.perimeter_px}</td>
      <td class="mono">${c.circularity.toFixed(3)}</td>
      <td class="mono">${c.solidity.toFixed(3)}</td>
      <td class="mono">${c.aspect_ratio.toFixed(2)}</td>
      <td class="mono">${c.mean_rfu}</td>
      <td class="mono">(${c.centroid_x}, ${c.centroid_y})</td>
      <td><span class="status-pill ${isGood ? "status-good" : "status-bad"}">${c.status}</span></td>
    `;
    tr.addEventListener("click", () => {
      state.selectedCellId = c.cell_id;
      renderViewport();
      renderInspector();
      renderCellsTable();
      renderScatterChart();
      renderSolidityChart();
      document.querySelector('[data-tab="viewer"]').click();
    });
    tbody.appendChild(tr);
  });
}

/* ---------------- BATCH MULTI-IMAGE ENGINE ---------------- */

async function runBatchOnFiles(files) {
  const opts = getCurrentOptions();
  state.batchSummary = [];
  state.batchAllCells = [];

  for (const file of files) {
    const url = URL.createObjectURL(file);
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    URL.revokeObjectURL(url);

    const tmp = document.createElement("canvas");
    const scale = Math.min(1, 680 / Math.max(img.naturalWidth, img.naturalHeight));
    tmp.width = Math.round(img.naturalWidth * scale);
    tmp.height = Math.round(img.naturalHeight * scale);
    tmp.getContext("2d").drawImage(img, 0, 0, tmp.width, tmp.height);

    const res = segmentCanvas(tmp, opts);
    recordBatchRow(file.name, res);
  }
  renderBatchTable();
  document.querySelector('[data-tab="batch"]').click();
}

async function runFourSlideBenchmark() {
  state.batchSummary = [];
  state.batchAllCells = [];
  const baseOpts = getCurrentOptions();

  const tasks = [
    { name: "hucre.jpg (GFP)", kind: "img", src: "./samples/hucre.jpg", ch: "gfp" },
    { name: "hucre.jpg (DAPI)", kind: "img", src: "./samples/hucre.jpg", ch: "dapi" },
    { name: "synthetic_tissue (GFP)", kind: "synth_fluor", ch: "gfp" },
    { name: "synthetic_brightfield", kind: "synth_bf", ch: "brightfield" },
  ];

  const savedCanvas = document.createElement("canvas");
  savedCanvas.width = state.sourceCanvas.width;
  savedCanvas.height = state.sourceCanvas.height;
  savedCanvas.getContext("2d").drawImage(state.sourceCanvas, 0, 0);

  for (const t of tasks) {
    if (t.kind === "img") {
      try {
        const img = await new Promise((res, rej) => {
          const el = new Image(); el.onload = () => res(el); el.onerror = rej; el.src = t.src;
        });
        const scale = Math.min(1, 680 / Math.max(img.naturalWidth, img.naturalHeight));
        state.sourceCanvas.width = Math.round(img.naturalWidth * scale);
        state.sourceCanvas.height = Math.round(img.naturalHeight * scale);
        state.sourceCanvas.getContext("2d").drawImage(img, 0, 0, state.sourceCanvas.width, state.sourceCanvas.height);
      } catch {
        renderSyntheticSlide("synth_fluor");
      }
    } else {
      renderSyntheticSlide(t.kind);
    }
    const res = segmentCanvas(state.sourceCanvas, { ...baseOpts, channel: t.ch });
    recordBatchRow(t.name, res);
  }

  // Restore active canvas
  state.sourceCanvas.width = savedCanvas.width;
  state.sourceCanvas.height = savedCanvas.height;
  state.sourceCanvas.getContext("2d").drawImage(savedCanvas, 0, 0);
  renderBatchTable();
}

function recordBatchRow(filename, res) {
  const pct = res.total_cells ? ((res.healthy_count / res.total_cells) * 100).toFixed(1) : "0.0";
  state.batchSummary.push({
    filename,
    channel: res.channel.toUpperCase(),
    total_cells: res.total_cells,
    healthy_count: res.healthy_count,
    atypical_count: res.atypical_count,
    healthy_pct: pct,
    mean_area_px: res.mean_area_px,
    mean_circularity: res.mean_circularity,
  });
  res.cells.forEach((c) => state.batchAllCells.push({ filename, ...c }));
}

function renderBatchTable() {
  const tbody = $("batch-tbody");
  tbody.innerHTML = "";
  state.batchSummary.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${r.filename}</strong></td>
      <td class="mono">${r.channel}</td>
      <td class="mono">${r.total_cells}</td>
      <td class="mono good">${r.healthy_count}</td>
      <td class="mono bad">${r.atypical_count}</td>
      <td class="mono">${r.healthy_pct}%</td>
      <td class="mono">${r.mean_area_px}</td>
      <td class="mono">${r.mean_circularity}</td>
    `;
    tbody.appendChild(tr);
  });
  const has = state.batchSummary.length > 0;
  $("batch-summary-csv-btn").disabled = !has;
  $("batch-cells-csv-btn").disabled = !has;
}

/* ---------------- EXPORTS & HISTORY ---------------- */

function downloadTextFile(filename, content, mime = "text/csv;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportSingleCsv() {
  const r = state.lastResult;
  if (!r) return;
  const header = "Cell ID,Area (px),Perimeter (px),Circularity,Solidity,Aspect Ratio,Intensity (RFU),Centroid X,Centroid Y,Status\n";
  const rows = r.cells.map((c) => `${c.cell_id},${c.area_px},${c.perimeter_px},${c.circularity},${c.solidity},${c.aspect_ratio},${c.mean_rfu},${c.centroid_x},${c.centroid_y},"${c.status}"`).join("\n");
  downloadTextFile(`cells_${r.channel}.csv`, header + rows);
}

function exportPrintableLabReport() {
  const r = state.lastResult;
  if (!r) return;
  const annUrl = buildAnnotatedCanvas(r).toDataURL("image/png");
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(`<!DOCTYPE html><html><head><title>Cell Morphology Lab Report</title>
  <style>
    body { font-family: Segoe UI, system-ui, sans-serif; color: #0f172a; max-width: 860px; margin: 24px auto; padding: 0 20px; }
    h1 { border-bottom: 2px solid #059669; padding-bottom: 8px; }
    img { max-width: 100%; border-radius: 10px; border: 1px solid #cbd5e1; margin: 12px 0; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
    th { background: #f1f5f9; }
  </style></head><body>
  <h1>Cell Morphology &amp; Fluorescence Analysis Report</h1>
  <p><strong>Slide:</strong> ${state.slideName} | <strong>Channel:</strong> ${CHANNEL_META[r.channel].label} | <strong>Total Cells:</strong> ${r.total_cells} (Healthy: ${r.healthy_count}, Atypical: ${r.atypical_count}) | <strong>Mean Circularity:</strong> ${r.mean_circularity}</p>
  <img src="${annUrl}" alt="Annotated microscopy" />
  <h3>Detected Cells (Top 30)</h3>
  <table><tr><th>ID</th><th>Area (px²)</th><th>Perimeter</th><th>Circularity</th><th>Solidity</th><th>Aspect</th><th>RFU</th><th>Status</th></tr>
  ${r.cells.slice(0, 30).map((c) => `<tr><td>#${c.cell_id}</td><td>${c.area_px}</td><td>${c.perimeter_px}</td><td>${c.circularity}</td><td>${c.solidity}</td><td>${c.aspect_ratio}</td><td>${c.mean_rfu}</td><td>${c.status}</td></tr>`).join("")}
  </table>
  <p style="font-size:12px;color:#64748b;">Generated by Cell Morphology Analyzer (https://emiresti.github.io/Cell-Morphology-Analyzer/)</p>
  <script>window.print();</script></body></html>`);
  win.document.close();
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); }
  catch { return []; }
}

function saveCurrentRunToHistory() {
  const r = state.lastResult;
  if (!r) return;
  const hist = getHistory();
  hist.unshift({
    ts: new Date().toLocaleString(),
    slide: state.slideName,
    channel: r.channel.toUpperCase(),
    total: r.total_cells,
    healthy: r.healthy_count,
    atypical: r.atypical_count,
    circ: r.mean_circularity,
  });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(hist.slice(0, 40)));
  renderHistory();
  const btn = $("save-run-btn");
  const prev = btn.textContent;
  btn.textContent = "✓ Saved";
  setTimeout(() => { btn.textContent = prev; }, 1200);
}

function renderHistory() {
  const tbody = $("history-tbody");
  const hist = getHistory();
  if (!hist.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;padding:20px;">No logged runs yet. Click "Log Run" on the microscopy stage to record an experiment.</td></tr>`;
    return;
  }
  tbody.innerHTML = hist.map((h) => `
    <tr>
      <td class="mono">${h.ts}</td>
      <td><strong>${h.slide}</strong></td>
      <td class="mono">${h.channel}</td>
      <td class="mono">${h.total}</td>
      <td class="mono good">${h.healthy}</td>
      <td class="mono bad">${h.atypical}</td>
      <td class="mono">${h.circ}</td>
    </tr>
  `).join("");
}

/* ---------------- EVENTS & LANGUAGE ---------------- */

function applyLanguage() {
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  $("lang-tr").classList.toggle("active", state.lang === "tr");
  $("lang-en").classList.toggle("active", state.lang === "en");
}

function bindEvents() {
  $("lang-tr").addEventListener("click", () => { state.lang = "tr"; applyLanguage(); });
  $("lang-en").addEventListener("click", () => { state.lang = "en"; applyLanguage(); });

  $("sample-select").addEventListener("change", () => loadPresetSlide($("sample-select").value));
  $("channel-select").addEventListener("change", runCurrentAnalysis);
  $("view-mode-select").addEventListener("change", renderViewport);

  [
    ["watershed-slider", "watershed-val"],
    ["min-area-slider", "min-area-val"],
    ["circ-slider", "circ-val"],
    ["sens-slider", "sens-val"],
  ].forEach(([sid, vid]) => {
    $(sid).addEventListener("input", () => {
      $(vid).textContent = $(sid).value;
      runCurrentAnalysis();
    });
  });

  $("split-slider").addEventListener("input", () => {
    state.splitPercent = parseInt($("split-slider").value, 10);
    renderViewport();
  });

  // Click cell on microscopy canvas
  $("microscopy-canvas").addEventListener("click", (ev) => {
    const r = state.lastResult;
    if (!r || !r.cells.length) return;
    const rect = ev.currentTarget.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * r.width;
    const y = ((ev.clientY - rect.top) / rect.height) * r.height;
    let best = null, bestD = 32;
    r.cells.forEach((c) => {
      const dist = Math.hypot(c.centroid_x - x, c.centroid_y - y);
      if (dist < bestD) { bestD = dist; best = c; }
    });
    if (best) {
      state.selectedCellId = best.cell_id;
      renderViewport();
      renderInspector();
      renderCellsTable();
      renderScatterChart();
      renderSolidityChart();
    }
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${t}`));
    });
  });

  // Uploads
  $("upload-single-btn").addEventListener("click", () => $("single-file-input").click());
  $("single-file-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      loadImageIntoSource(img, file.name);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });

  $("upload-batch-btn").addEventListener("click", () => $("batch-file-input").click());
  $("batch-file-input").addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length) runBatchOnFiles(Array.from(e.target.files));
  });

  // Exports
  $("download-png-btn").addEventListener("click", () => {
    if (!state.lastResult) return;
    const a = document.createElement("a");
    a.download = `annotated_${state.lastResult.channel}.png`;
    a.href = buildAnnotatedCanvas(state.lastResult).toDataURL("image/png");
    a.click();
  });
  $("download-csv-btn").addEventListener("click", exportSingleCsv);
  $("export-pdf-btn").addEventListener("click", exportPrintableLabReport);
  $("save-run-btn").addEventListener("click", saveCurrentRunToHistory);
  $("clear-history-btn").addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
  });

  // Chart PNG downloads
  document.querySelectorAll(".chart-png-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = $(btn.dataset.canvas);
      if (!c) return;
      const a = document.createElement("a");
      a.download = `${btn.dataset.name}.png`;
      a.href = c.toDataURL("image/png");
      a.click();
    });
  });

  // Batch buttons
  $("run-demo-batch-btn").addEventListener("click", runFourSlideBenchmark);
  $("batch-summary-csv-btn").addEventListener("click", () => {
    const hdr = "Filename,Channel,Total Cells,Healthy,Atypical,Healthy %,Mean Area (px),Mean Circularity\n";
    const body = state.batchSummary.map((r) => `"${r.filename}",${r.channel},${r.total_cells},${r.healthy_count},${r.atypical_count},${r.healthy_pct},${r.mean_area_px},${r.mean_circularity}`).join("\n");
    downloadTextFile("summary_per_image.csv", hdr + body);
  });
  $("batch-cells-csv-btn").addEventListener("click", () => {
    const hdr = "Filename,Cell ID,Area (px),Perimeter (px),Circularity,Solidity,Aspect Ratio,Intensity (RFU),Centroid X,Centroid Y,Status\n";
    const body = state.batchAllCells.map((c) => `"${c.filename}",${c.cell_id},${c.area_px},${c.perimeter_px},${c.circularity},${c.solidity},${c.aspect_ratio},${c.mean_rfu},${c.centroid_x},${c.centroid_y},"${c.status}"`).join("\n");
    downloadTextFile("all_cells_detailed.csv", hdr + body);
  });
}

function init() {
  bindEvents();
  applyLanguage();
  renderHistory();
  loadPresetSlide("hucre");
}

init();
