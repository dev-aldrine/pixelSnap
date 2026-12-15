(() => {
  // DOM Elements
  const fileInput = document.getElementById('fileInput');
  const projectNameInput = document.getElementById('projectNameInput');
  const saveProjectBtn = document.getElementById('saveProjectBtn');
  const loadProjectInput = document.getElementById('loadProjectInput');
  const dropzone = document.getElementById('dropzone');
  const dropUploadBtn = document.getElementById('dropUploadBtn');
  const dropSampleBtn = document.getElementById('dropSampleBtn');
  const sampleBtn = document.getElementById('sampleBtn');
  const editorView = document.getElementById('editorView');

  const sourceCanvas = document.getElementById('sourceCanvas');
  const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  const outputCanvas = document.getElementById('outputCanvas');
  const outputCtx = outputCanvas.getContext('2d');

  const sourceInfo = document.getElementById('sourceInfo');
  const outputInfo = document.getElementById('outputInfo');
  const colorCountBadge = document.getElementById('colorCountBadge');
  const paletteStrip = document.getElementById('paletteStrip');
  const outputViewport = document.getElementById('outputViewport');

  const showGridToggle = document.getElementById('showGridToggle');
  const showDotsToggle = document.getElementById('showDotsToggle');
  const outputGridToggle = document.getElementById('outputGridToggle');
  const zoomSelectionBtn = document.getElementById('zoomSelectionBtn');
  const resetCropBtn = document.getElementById('resetCropBtn');
  const cropInfo = document.getElementById('cropInfo');
  const eyedropperBtn = document.getElementById('eyedropperBtn');
  const eyedropperHint = document.getElementById('eyedropperHint');

  const targetWidthInput = document.getElementById('targetWidth');
  const targetHeightInput = document.getElementById('targetHeight');
  const lockAspectBtn = document.getElementById('lockAspectBtn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  const samplingMethod = document.getElementById('samplingMethod');
  const offsetXInput = document.getElementById('offsetX');
  const offsetYInput = document.getElementById('offsetY');
  const cropMarginInput = document.getElementById('cropMargin');
  const offsetXVal = document.getElementById('offsetXVal');
  const offsetYVal = document.getElementById('offsetYVal');
  const marginVal = document.getElementById('marginVal');
  const resetGridBtn = document.getElementById('resetGridBtn');

  const quantizeToggle = document.getElementById('quantizeToggle');
  const quantizeControls = document.getElementById('quantizeControls');
  const maxColorsInput = document.getElementById('maxColors');
  const maxColorsVal = document.getElementById('maxColorsVal');

  const removeBgToggle = document.getElementById('removeBgToggle');
  const bgControls = document.getElementById('bgControls');
  const bgColorPicker = document.getElementById('bgColorPicker');
  const bgColorHex = document.getElementById('bgColorHex');
  const autoBgBtn = document.getElementById('autoBgBtn');
  const bgToleranceInput = document.getElementById('bgTolerance');
  const bgToleranceVal = document.getElementById('bgToleranceVal');
  const bgContiguous = document.getElementById('bgContiguous');

  const exportTrueBtn = document.getElementById('exportTrueBtn');
  const exportTrueBtn2 = document.getElementById('exportTrueBtn2');
  const sendToEditorBtn = document.getElementById('sendToEditorBtn');
  const exportUpscaledBtn = document.getElementById('exportUpscaledBtn');
  const upscaleFactor = document.getElementById('upscaleFactor');
  const copyBtn = document.getElementById('copyBtn');
  const toastEl = document.getElementById('toast');

  // Mode Tabs & Pixel Editor DOM
  const tabConverter = document.getElementById('tabConverter');
  const tabEditor = document.getElementById('tabEditor');
  const tabStitch = document.getElementById('tabStitch');
  const converterWorkspace = document.getElementById('converterWorkspace');
  const pixelEditorWorkspace = document.getElementById('pixelEditorWorkspace');
  const peWorkspaceTitle = document.getElementById('peWorkspaceTitle');
  const peSheetTintWrap = document.getElementById('peSheetTintWrap');
  const peSheetEdgesWrap = document.getElementById('peSheetEdgesWrap');
  const peLayersSection = document.getElementById('peLayersSection');
  const peExpandSection = document.getElementById('peExpandSection');

  const peCanvas = document.getElementById('peCanvas');
  const peCtx = peCanvas.getContext('2d');
  const peViewport = document.getElementById('peViewport');
  const peCanvasStage = peCanvas.parentElement;
  const peSizeBadge = document.getElementById('peSizeBadge');
  const peCursorBadge = document.getElementById('peCursorBadge');
  const peGridToggle = document.getElementById('peGridToggle');
  const peSheetTintToggle = document.getElementById('peSheetTintToggle');
  const peSheetEdgesToggle = document.getElementById('peSheetEdgesToggle');
  const peZoomOutBtn = document.getElementById('peZoomOutBtn');
  const peZoomInBtn = document.getElementById('peZoomInBtn');
  const peZoomFitBtn = document.getElementById('peZoomFitBtn');
  const peZoomLabel = document.getElementById('peZoomLabel');
  const peUndoBtn = document.getElementById('peUndoBtn');
  const peRedoBtn = document.getElementById('peRedoBtn');
  const peToolBtns = document.querySelectorAll('.tool-btn');
  const peRegionActions = document.getElementById('peRegionActions');
  const peRegRotBtn = document.getElementById('peRegRotBtn');
  const peRegFlipHBtn = document.getElementById('peRegFlipHBtn');
  const peRegFlipVBtn = document.getElementById('peRegFlipVBtn');
  const peRegRemoveBtn = document.getElementById('peRegRemoveBtn');
  const peFillOptions = document.getElementById('peFillOptions');
  const peFillGlobal = document.getElementById('peFillGlobal');
  const peShapeOptions = document.getElementById('peShapeOptions');
  const peShapeFilled = document.getElementById('peShapeFilled');
  const peSelActions = document.getElementById('peSelActions');
  const peSelCopyBtn = document.getElementById('peSelCopyBtn');
  const peSelPasteBtn = document.getElementById('peSelPasteBtn');
  const peSelFlipHBtn = document.getElementById('peSelFlipHBtn');
  const peSelFlipVBtn = document.getElementById('peSelFlipVBtn');
  const peSelRotateBtn = document.getElementById('peSelRotateBtn');
  const peSelDeleteBtn = document.getElementById('peSelDeleteBtn');
  const peMirrorX = document.getElementById('peMirrorX');
  const peMirrorY = document.getElementById('peMirrorY');
  const peMirrorScope = document.getElementById('peMirrorScope');
  const peColorPicker = document.getElementById('peColorPicker');
  const peColorHex = document.getElementById('peColorHex');
  const peBrushOpacity = document.getElementById('peBrushOpacity');
  const peBrushOpacityVal = document.getElementById('peBrushOpacityVal');
  const peClearBtn = document.getElementById('peClearBtn');
  const pePalette = document.getElementById('pePalette');

  // Layers DOM
  const peAddLayerBtn = document.getElementById('peAddLayerBtn');
  const peMergeLayerBtn = document.getElementById('peMergeLayerBtn');
  const peLayerList = document.getElementById('peLayerList');
  const peLayerOpacity = document.getElementById('peLayerOpacity');
  const peLayerOpacityVal = document.getElementById('peLayerOpacityVal');
  const peExportTrueBtn = document.getElementById('peExportTrueBtn');
  const peUpscaleFactor = document.getElementById('peUpscaleFactor');
  const peExportUpscaledBtn = document.getElementById('peExportUpscaledBtn');
  const peCopyBtn = document.getElementById('peCopyBtn');

  // Sheets, Expand & Stitch Dialog DOM
  const peNewSheetBtn = document.getElementById('peNewSheetBtn');
  const peUploadInput = document.getElementById('peUploadInput');
  const peSheetList = document.getElementById('peSheetList');
  const peExpandAmount = document.getElementById('peExpandAmount');
  const peExpandBtns = document.querySelectorAll('.pe-expand-btn');
  const stitchDialog = document.getElementById('stitchDialog');
  const stitchDialogInfo = document.getElementById('stitchDialogInfo');
  const newSheetDialog = document.getElementById('newSheetDialog');
  const newSheetW = document.getElementById('newSheetW');
  const newSheetH = document.getElementById('newSheetH');
  const peEdgeButtons = document.getElementById('peEdgeButtons');
  const attachPickerDialog = document.getElementById('attachPickerDialog');
  const attachPickerTitle = document.getElementById('attachPickerTitle');
  const attachPickerList = document.getElementById('attachPickerList');

  // State
  let sourceImage = null;
  let sourcePixelData = null; // ImageData of the original image
  let sourceFileName = 'pixel-art';
  let trueResultCanvas = document.createElement('canvas'); // Holds exact WxH result
  let aspectLocked = true;
  let eyedropperActive = false;
  let zoomToSelection = false;
  let lockedZoomView = null; // { x, y, w, h } frozen while zooming so micro-adjustments don't shift the view

  // Selection box in source image pixel coordinates
  let cropRect = { x: 0, y: 0, w: 0, h: 0 };
  // Current view transform on sourceCanvas: maps source (sx, sy) -> canvas (cx, cy)
  let viewTransform = { viewX: 0, viewY: 0, scale: 1 };

  // Interactive crop drag state
  // mode: null | 'nw' | 'ne' | 'sw' | 'se' | 'move' | 'draw'
  let dragMode = null;
  let dragStartImgX = 0;
  let dragStartImgY = 0;
  let dragStartRect = null;

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function rgbToHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map((v) => v.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()
    );
  }

  // Load image from HTMLImageElement or Canvas
  function setSourceImage(img, name = 'pixel-art') {
    sourceImage = img;
    sourceFileName = name.replace(/\.[^/.]+$/, '');

    // Extract raw pixel data once
    const off = document.createElement('canvas');
    off.width = img.width;
    off.height = img.height;
    const offCtx = off.getContext('2d', { willReadFrequently: true });
    offCtx.drawImage(img, 0, 0);
    sourcePixelData = offCtx.getImageData(0, 0, img.width, img.height);

    sourceInfo.textContent = `${img.width} × ${img.height} px`;
    cropRect = { x: 0, y: 0, w: img.width, h: img.height };
    zoomToSelection = false;
    lockedZoomView = null;
    zoomSelectionBtn.classList.remove('active');
    dropzone.classList.add('hidden');
    editorView.classList.remove('hidden');

    exportTrueBtn.disabled = false;
    exportTrueBtn2.disabled = false;
    sendToEditorBtn.disabled = false;
    exportUpscaledBtn.disabled = false;
    copyBtn.disabled = false;

    detectCornerBgColor(false);
    processAll();
  }

  function loadFile(file) {
    if (!file) return;
    if (file.name.toLowerCase().endsWith('.psnap')) {
      loadPsnapFile(file);
      return;
    }
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image or .psnap file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => setSourceImage(img, file.name);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Generate a simulated "AI-generated" 512x512 image of a 16x16 potion bottle
  // with slight blur, anti-aliasing, and a tiny offset so the user can see the converter shine.
  function generateSimulatedAISample() {
    const sprite = [
      '................',
      '......CCCC......',
      '......CccC......',
      '.....GGGGGG.....',
      '......GggG......',
      '.....GggggG.....',
      '....GgrrrrGG....',
      '...GgrRRrrrGG...',
      '...GgRRRRrrGG...',
      '..GgRRwRRRrrGG..',
      '..GgRwwRRRRrGG..',
      '..GgRRRRRRrrGG..',
      '...GgRRRRrrGG...',
      '....GGrrrrGG....',
      '.....GGGGGG.....',
      '................',
    ];
    const colors = {
      '.': '#1e2230',
      'C': '#8b5a2b',
      'c': '#c48a47',
      'G': '#a3c4dc',
      'g': '#d9eefc',
      'r': '#b91c1c',
      'R': '#ef4444',
      'w': '#fecaca',
    };

    const small = document.createElement('canvas');
    small.width = 16;
    small.height = 16;
    const sCtx = small.getContext('2d');
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        sCtx.fillStyle = colors[sprite[y][x]];
        sCtx.fillRect(x, y, 1, 1);
      }
    }

    // Upscale with smoothing + slight blur + slight offset to mimic AI generation
    const aiCanvas = document.createElement('canvas');
    aiCanvas.width = 512;
    aiCanvas.height = 512;
    const aCtx = aiCanvas.getContext('2d');
    aCtx.fillStyle = '#1e2230';
    aCtx.fillRect(0, 0, 512, 512);
    aCtx.imageSmoothingEnabled = true;
    aCtx.imageSmoothingQuality = 'high';
    aCtx.filter = 'blur(2.5px)';
    aCtx.drawImage(small, 4, -3, 506, 514);
    aCtx.filter = 'none';

    // Add subtle AI-like grain
    const imgData = aCtx.getImageData(0, 0, 512, 512);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const noise = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 10 - 5;
      d[i] = Math.max(0, Math.min(255, d[i] + noise));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + noise));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + noise));
    }
    aCtx.putImageData(imgData, 0, 0);

    // Set preset to 16x16
    setResolution(16, 16);
    setSourceImage(aiCanvas, 'ai-potion-sample.png');
    showToast('Loaded simulated blurry AI 16×16 sample!');
  }

  // Compute sampling grid geometry in source image coordinates (using cropRect + margin)
  function getGridGeometry() {
    const cols = Math.max(2, Math.min(256, parseInt(targetWidthInput.value, 10) || 16));
    const rows = Math.max(2, Math.min(256, parseInt(targetHeightInput.value, 10) || 16));

    const marginPct = parseFloat(cropMarginInput.value) / 100;
    const cropX = cropRect.x + cropRect.w * marginPct;
    const cropY = cropRect.y + cropRect.h * marginPct;
    const cropW = Math.max(1, cropRect.w * (1 - 2 * marginPct));
    const cropH = Math.max(1, cropRect.h * (1 - 2 * marginPct));

    const cellW = cropW / cols;
    const cellH = cropH / rows;

    const offsetX = (parseFloat(offsetXInput.value) / 100) * cellW;
    const offsetY = (parseFloat(offsetYInput.value) / 100) * cellH;

    return { cols, rows, startX: cropX + offsetX, startY: cropY + offsetY, cellW, cellH };
  }

  // Sample a single cell from sourcePixelData
  function sampleCell(x0, y0, cellW, cellH, method) {
    const sw = sourcePixelData.width;
    const sh = sourcePixelData.height;
    const data = sourcePixelData.data;

    const clampX = (x) => Math.max(0, Math.min(sw - 1, Math.floor(x)));
    const clampY = (y) => Math.max(0, Math.min(sh - 1, Math.floor(y)));

    if (method === 'center') {
      const cx = clampX(x0 + cellW * 0.5);
      const cy = clampY(y0 + cellH * 0.5);
      const idx = (cy * sw + cx) * 4;
      return [data[idx], data[idx + 1], data[idx + 2], data[idx + 3]];
    }

    // For dominant / median / average, sample the inner 50% core of the cell
    // to avoid blurry AI edges between pixels.
    const pad = method === 'average' ? 0.1 : 0.25;
    const sx = clampX(x0 + cellW * pad);
    const ex = clampX(x0 + cellW * (1 - pad));
    const sy = clampY(y0 + cellH * pad);
    const ey = clampY(y0 + cellH * (1 - pad));

    const stepX = Math.max(1, Math.floor((ex - sx + 1) / 8));
    const stepY = Math.max(1, Math.floor((ey - sy + 1) / 8));

    if (method === 'average') {
      let r = 0, g = 0, b = 0, a = 0, count = 0;
      for (let y = sy; y <= ey; y += stepY) {
        for (let x = sx; x <= ex; x += stepX) {
          const idx = (y * sw + x) * 4;
          r += data[idx];
          g += data[idx + 1];
          b += data[idx + 2];
          a += data[idx + 3];
          count++;
        }
      }
      if (!count) return [0, 0, 0, 0];
      return [Math.round(r / count), Math.round(g / count), Math.round(b / count), Math.round(a / count)];
    }

    if (method === 'median') {
      const rs = [], gs = [], bs = [], as = [];
      for (let y = sy; y <= ey; y += stepY) {
        for (let x = sx; x <= ex; x += stepX) {
          const idx = (y * sw + x) * 4;
          rs.push(data[idx]);
          gs.push(data[idx + 1]);
          bs.push(data[idx + 2]);
          as.push(data[idx + 3]);
        }
      }
      if (!rs.length) return [0, 0, 0, 0];
      rs.sort((a, b) => a - b);
      gs.sort((a, b) => a - b);
      bs.sort((a, b) => a - b);
      as.sort((a, b) => a - b);
      const mid = rs.length >> 1;
      return [rs[mid], gs[mid], bs[mid], as[mid]];
    }

    // Dominant (mode) with light 4-bit bucketing so slight JPEG noise clusters together
    const buckets = new Map();
    let bestKey = null;
    let bestCount = -1;

    for (let y = sy; y <= ey; y += stepY) {
      for (let x = sx; x <= ex; x += stepX) {
        const idx = (y * sw + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
        const key = ((r >> 4) << 12) | ((g >> 4) << 8) | ((b >> 4) << 4) | (a >> 4);
        let entry = buckets.get(key);
        if (!entry) {
          entry = { count: 0, r: 0, g: 0, b: 0, a: 0 };
          buckets.set(key, entry);
        }
        entry.count++;
        entry.r += r;
        entry.g += g;
        entry.b += b;
        entry.a += a;
        if (entry.count > bestCount) {
          bestCount = entry.count;
          bestKey = key;
        }
      }
    }

    if (bestKey === null) return [0, 0, 0, 0];
    const best = buckets.get(bestKey);
    return [
      Math.round(best.r / best.count),
      Math.round(best.g / best.count),
      Math.round(best.b / best.count),
      Math.round(best.a / best.count),
    ];
  }

  // Simple K-Means palette quantization for opaque pixels
  function quantizePixels(pixels, maxColors) {
    const opaqueIndices = [];
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] > 127) opaqueIndices.push(i);
    }
    if (opaqueIndices.length === 0) return;

    // Collect unique colors
    const uniqueMap = new Map();
    for (const idx of opaqueIndices) {
      const key = (pixels[idx] << 16) | (pixels[idx + 1] << 8) | pixels[idx + 2];
      uniqueMap.set(key, (uniqueMap.get(key) || 0) + 1);
    }
    if (uniqueMap.size <= maxColors) return;

    // Initialize centroids from most frequent colors (spread apart)
    const sortedColors = [...uniqueMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => [(k >> 16) & 255, (k >> 8) & 255, k & 255]);

    const centroids = [sortedColors[0].slice()];
    for (let c = 1; c < sortedColors.length && centroids.length < maxColors; c++) {
      const cand = sortedColors[c];
      let minDist = Infinity;
      for (const cent of centroids) {
        const d = (cand[0] - cent[0]) ** 2 + (cand[1] - cent[1]) ** 2 + (cand[2] - cent[2]) ** 2;
        if (d < minDist) minDist = d;
      }
      if (minDist > 400 || centroids.length + (sortedColors.length - c) <= maxColors) {
        centroids.push(cand.slice());
      }
    }
    while (centroids.length < maxColors && centroids.length < sortedColors.length) {
      centroids.push(sortedColors[centroids.length].slice());
    }

    // 8 iterations of k-means
    const k = centroids.length;
    const sums = new Float64Array(k * 3);
    const counts = new Uint32Array(k);

    for (let iter = 0; iter < 8; iter++) {
      sums.fill(0);
      counts.fill(0);

      for (const idx of opaqueIndices) {
        const r = pixels[idx], g = pixels[idx + 1], b = pixels[idx + 2];
        let best = 0;
        let bestDist = Infinity;
        for (let j = 0; j < k; j++) {
          const dr = r - centroids[j][0];
          const dg = g - centroids[j][1];
          const db = b - centroids[j][2];
          const dist = dr * dr + dg * dg + db * db;
          if (dist < bestDist) {
            bestDist = dist;
            best = j;
          }
        }
        sums[best * 3] += r;
        sums[best * 3 + 1] += g;
        sums[best * 3 + 2] += b;
        counts[best]++;
      }

      for (let j = 0; j < k; j++) {
        if (counts[j] > 0) {
          centroids[j][0] = Math.round(sums[j * 3] / counts[j]);
          centroids[j][1] = Math.round(sums[j * 3 + 1] / counts[j]);
          centroids[j][2] = Math.round(sums[j * 3 + 2] / counts[j]);
        }
      }
    }

    // Map each pixel to nearest centroid
    for (const idx of opaqueIndices) {
      const r = pixels[idx], g = pixels[idx + 1], b = pixels[idx + 2];
      let best = 0;
      let bestDist = Infinity;
      for (let j = 0; j < k; j++) {
        const dr = r - centroids[j][0];
        const dg = g - centroids[j][1];
        const db = b - centroids[j][2];
        const dist = dr * dr + dg * dg + db * db;
        if (dist < bestDist) {
          bestDist = dist;
          best = j;
        }
      }
      pixels[idx] = centroids[best][0];
      pixels[idx + 1] = centroids[best][1];
      pixels[idx + 2] = centroids[best][2];
    }
  }

  // Background removal (flood fill from edges or global)
  function removeBackground(pixels, w, h, targetRgb, tolerance, contiguous) {
    const tolSq = tolerance * tolerance * 3;
    const matches = (idx) => {
      if (pixels[idx + 3] === 0) return true;
      const dr = pixels[idx] - targetRgb[0];
      const dg = pixels[idx + 1] - targetRgb[1];
      const db = pixels[idx + 2] - targetRgb[2];
      return dr * dr + dg * dg + db * db <= tolSq;
    };

    if (!contiguous) {
      for (let i = 0; i < pixels.length; i += 4) {
        if (matches(i)) pixels[i + 3] = 0;
      }
      return;
    }

    const visited = new Uint8Array(w * h);
    const queue = [];

    const pushIfMatch = (x, y) => {
      const pos = y * w + x;
      if (visited[pos]) return;
      if (matches(pos * 4)) {
        visited[pos] = 1;
        queue.push(pos);
      }
    };

    for (let x = 0; x < w; x++) {
      pushIfMatch(x, 0);
      pushIfMatch(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      pushIfMatch(0, y);
      pushIfMatch(w - 1, y);
    }

    while (queue.length > 0) {
      const pos = queue.pop();
      pixels[pos * 4 + 3] = 0;
      const x = pos % w;
      const y = (pos - x) / w;
      if (x > 0) pushIfMatch(x - 1, y);
      if (x < w - 1) pushIfMatch(x + 1, y);
      if (y > 0) pushIfMatch(x, y - 1);
      if (y < h - 1) pushIfMatch(x, y + 1);
    }
  }

  // Convert canvas display coordinates to source image coordinates
  function clientToSource(clientX, clientY) {
    const rect = sourceCanvas.getBoundingClientRect();
    const cx = ((clientX - rect.left) / rect.width) * sourceCanvas.width;
    const cy = ((clientY - rect.top) / rect.height) * sourceCanvas.height;
    return {
      x: viewTransform.viewX + cx / viewTransform.scale,
      y: viewTransform.viewY + cy / viewTransform.scale,
      cx,
      cy,
    };
  }

  function sourceToCanvas(sx, sy) {
    return {
      x: (sx - viewTransform.viewX) * viewTransform.scale,
      y: (sy - viewTransform.viewY) * viewTransform.scale,
    };
  }

  // Hit-test corner handles or inside cropRect in canvas coordinates
  function hitTestCrop(cx, cy) {
    const tl = sourceToCanvas(cropRect.x, cropRect.y);
    const br = sourceToCanvas(cropRect.x + cropRect.w, cropRect.y + cropRect.h);
    const hitR = 12;

    const corners = [
      { id: 'nw', x: tl.x, y: tl.y },
      { id: 'ne', x: br.x, y: tl.y },
      { id: 'sw', x: tl.x, y: br.y },
      { id: 'se', x: br.x, y: br.y },
    ];
    for (const c of corners) {
      if (Math.hypot(cx - c.x, cy - c.y) <= hitR) return c.id;
    }
    if (cx >= tl.x && cx <= br.x && cy >= tl.y && cy <= br.y) {
      return 'move';
    }
    return 'draw';
  }

  function computeZoomView() {
    const pad = Math.max(cropRect.w, cropRect.h) * 0.25;
    const x = Math.max(0, cropRect.x - pad);
    const y = Math.max(0, cropRect.y - pad);
    const right = Math.min(sourceImage.width, cropRect.x + cropRect.w + pad);
    const bottom = Math.min(sourceImage.height, cropRect.y + cropRect.h + pad);
    return {
      x,
      y,
      w: Math.max(4, right - x),
      h: Math.max(4, bottom - y),
    };
  }

  // Draw source image + dimmed crop mask + corner handles + grid overlay
  function renderSourcePreview(grid) {
    const maxDisplay = 520;
    let viewX = 0;
    let viewY = 0;
    let viewW = sourceImage.width;
    let viewH = sourceImage.height;

    if (zoomToSelection && lockedZoomView) {
      viewX = lockedZoomView.x;
      viewY = lockedZoomView.y;
      viewW = lockedZoomView.w;
      viewH = lockedZoomView.h;
    }

    const scale = Math.min(maxDisplay / viewW, maxDisplay / viewH, zoomToSelection ? 12 : 2);
    const dw = Math.max(1, Math.round(viewW * scale));
    const dh = Math.max(1, Math.round(viewH * scale));

    viewTransform = { viewX, viewY, scale };

    sourceCanvas.width = dw;
    sourceCanvas.height = dh;
    sourceCtx.imageSmoothingEnabled = false;
    sourceCtx.drawImage(sourceImage, viewX, viewY, viewW, viewH, 0, 0, dw, dh);

    // Dim area outside cropRect
    const tl = sourceToCanvas(cropRect.x, cropRect.y);
    const br = sourceToCanvas(cropRect.x + cropRect.w, cropRect.y + cropRect.h);
    const isFull =
      cropRect.x <= 0.5 &&
      cropRect.y <= 0.5 &&
      cropRect.w >= sourceImage.width - 1 &&
      cropRect.h >= sourceImage.height - 1;

    if (!isFull) {
      sourceCtx.save();
      sourceCtx.fillStyle = 'rgba(0, 0, 0, 0.58)';
      sourceCtx.beginPath();
      sourceCtx.rect(0, 0, dw, dh);
      sourceCtx.rect(tl.x, tl.y, br.x - tl.x, br.y - tl.y);
      sourceCtx.fill('evenodd');
      sourceCtx.restore();
    }

    // Sampling grid inside cropRect
    if (showGridToggle.checked) {
      sourceCtx.save();
      sourceCtx.strokeStyle = 'rgba(108, 140, 255, 0.55)';
      sourceCtx.lineWidth = 1;

      const gTop = sourceToCanvas(grid.startX, grid.startY).y;
      const gBot = sourceToCanvas(grid.startX, grid.startY + grid.rows * grid.cellH).y;
      const gLeft = sourceToCanvas(grid.startX, grid.startY).x;
      const gRight = sourceToCanvas(grid.startX + grid.cols * grid.cellW, grid.startY).x;

      for (let c = 0; c <= grid.cols; c++) {
        const x = Math.round(sourceToCanvas(grid.startX + c * grid.cellW, 0).x) + 0.5;
        sourceCtx.beginPath();
        sourceCtx.moveTo(x, gTop);
        sourceCtx.lineTo(x, gBot);
        sourceCtx.stroke();
      }
      for (let r = 0; r <= grid.rows; r++) {
        const y = Math.round(sourceToCanvas(0, grid.startY + r * grid.cellH).y) + 0.5;
        sourceCtx.beginPath();
        sourceCtx.moveTo(gLeft, y);
        sourceCtx.lineTo(gRight, y);
        sourceCtx.stroke();
      }
      sourceCtx.restore();
    }

    // Sample dots
    if (showDotsToggle.checked && grid.cols <= 64 && grid.rows <= 64) {
      sourceCtx.save();
      sourceCtx.fillStyle = 'rgba(250, 204, 21, 0.85)';
      const dotR = Math.max(1.2, Math.min(2.5, grid.cellW * scale * 0.1));
      for (let r = 0; r < grid.rows; r++) {
        for (let c = 0; c < grid.cols; c++) {
          const pt = sourceToCanvas(
            grid.startX + (c + 0.5) * grid.cellW,
            grid.startY + (r + 0.5) * grid.cellH
          );
          sourceCtx.beginPath();
          sourceCtx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
          sourceCtx.fill();
        }
      }
      sourceCtx.restore();
    }

    // Selection box border + 4 draggable corner handles
    sourceCtx.save();
    sourceCtx.strokeStyle = '#ffffff';
    sourceCtx.lineWidth = 1.5;
    sourceCtx.strokeRect(tl.x + 0.5, tl.y + 0.5, br.x - tl.x - 1, br.y - tl.y - 1);

    const handleSize = 10;
    const handles = [
      [tl.x, tl.y],
      [br.x, tl.y],
      [tl.x, br.y],
      [br.x, br.y],
    ];
    for (const [hx, hy] of handles) {
      sourceCtx.fillStyle = '#6c8cff';
      sourceCtx.strokeStyle = '#ffffff';
      sourceCtx.lineWidth = 1.5;
      sourceCtx.fillRect(hx - handleSize / 2, hy - handleSize / 2, handleSize, handleSize);
      sourceCtx.strokeRect(hx - handleSize / 2, hy - handleSize / 2, handleSize, handleSize);
    }
    sourceCtx.restore();

    cropInfo.textContent = isFull
      ? 'Full Image'
      : `Box: ${Math.round(cropRect.w)}×${Math.round(cropRect.h)} @ (${Math.round(cropRect.x)}, ${Math.round(cropRect.y)})`;
  }

  // Main conversion pipeline
  function processAll() {
    if (!sourceImage || !sourcePixelData) return;

    const grid = getGridGeometry();
    renderSourcePreview(grid);

    const { cols, rows, startX, startY, cellW, cellH } = grid;
    trueResultCanvas.width = cols;
    trueResultCanvas.height = rows;
    const tCtx = trueResultCanvas.getContext('2d');
    const outImg = tCtx.createImageData(cols, rows);
    const outData = outImg.data;
    const method = samplingMethod.value;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const [red, green, blue, alpha] = sampleCell(
          startX + c * cellW,
          startY + r * cellH,
          cellW,
          cellH,
          method
        );
        const idx = (r * cols + c) * 4;
        outData[idx] = red;
        outData[idx + 1] = green;
        outData[idx + 2] = blue;
        outData[idx + 3] = alpha > 127 ? 255 : 0;
      }
    }

    // Optional background removal
    if (removeBgToggle.checked) {
      const targetRgb = hexToRgb(bgColorPicker.value);
      const tol = parseInt(bgToleranceInput.value, 10);
      removeBackground(outData, cols, rows, targetRgb, tol, bgContiguous.checked);
    }

    // Optional palette quantization
    if (quantizeToggle.checked) {
      const maxC = parseInt(maxColorsInput.value, 10);
      quantizePixels(outData, maxC);
    }

    tCtx.putImageData(outImg, 0, 0);

    // Render crisp upscaled preview
    const previewScale = Math.max(2, Math.floor(420 / Math.max(cols, rows)));
    outputCanvas.width = cols * previewScale;
    outputCanvas.height = rows * previewScale;
    outputCtx.imageSmoothingEnabled = false;
    outputCtx.clearRect(0, 0, outputCanvas.width, outputCanvas.height);
    outputCtx.drawImage(trueResultCanvas, 0, 0, outputCanvas.width, outputCanvas.height);

    if (outputGridToggle.checked && previewScale >= 4) {
      outputCtx.save();
      outputCtx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      outputCtx.lineWidth = 1;
      for (let c = 1; c < cols; c++) {
        const x = c * previewScale + 0.5;
        outputCtx.beginPath();
        outputCtx.moveTo(x, 0);
        outputCtx.lineTo(x, outputCanvas.height);
        outputCtx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = r * previewScale + 0.5;
        outputCtx.beginPath();
        outputCtx.moveTo(0, y);
        outputCtx.lineTo(outputCanvas.width, y);
        outputCtx.stroke();
      }
      outputCtx.restore();
    }

    // Update metadata & palette swatches
    outputInfo.textContent = `${cols} × ${rows} px`;
    const uniqueHex = new Set();
    for (let i = 0; i < outData.length; i += 4) {
      if (outData[i + 3] > 0) {
        uniqueHex.add(rgbToHex(outData[i], outData[i + 1], outData[i + 2]));
      }
    }
    colorCountBadge.textContent = `${uniqueHex.size} color${uniqueHex.size === 1 ? '' : 's'}`;

    paletteStrip.innerHTML = '';
    const hexList = [...uniqueHex].slice(0, 32);
    for (const hex of hexList) {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'swatch';
      sw.style.backgroundColor = hex;
      sw.title = `${hex} (click to set as background color)`;
      sw.addEventListener('click', () => {
        bgColorPicker.value = hex;
        bgColorHex.textContent = hex;
        removeBgToggle.checked = true;
        bgControls.classList.remove('disabled');
        processAll();
      });
      paletteStrip.appendChild(sw);
    }
  }

  function detectCornerBgColor(enableToggle = true) {
    if (!sourcePixelData) return;
    const { width: w, height: h, data } = sourcePixelData;
    const corners = [
      0,
      (w - 1) * 4,
      ((h - 1) * w) * 4,
      ((h - 1) * w + (w - 1)) * 4,
    ];
    let r = 0, g = 0, b = 0;
    for (const idx of corners) {
      r += data[idx];
      g += data[idx + 1];
      b += data[idx + 2];
    }
    const hex = rgbToHex(Math.round(r / 4), Math.round(g / 4), Math.round(b / 4));
    bgColorPicker.value = hex;
    bgColorHex.textContent = hex;
    if (enableToggle) {
      removeBgToggle.checked = true;
      bgControls.classList.remove('disabled');
      processAll();
      showToast(`Detected background color ${hex}`);
    }
  }

  function setResolution(w, h) {
    targetWidthInput.value = w;
    targetHeightInput.value = h;
    presetBtns.forEach((btn) => {
      const s = parseInt(btn.dataset.size, 10);
      btn.classList.toggle('active', s === w && s === h);
    });
    processAll();
  }

  // Export helpers
  function downloadCanvas(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function exportTrue() {
    if (!sourceImage) return;
    const w = trueResultCanvas.width;
    const h = trueResultCanvas.height;
    downloadCanvas(trueResultCanvas, `${sourceFileName}-${w}x${h}.png`);
    showToast(`Downloaded true ${w}×${h} PNG`);
  }

  function exportUpscaled() {
    if (!sourceImage) return;
    const factor = parseInt(upscaleFactor.value, 10);
    const w = trueResultCanvas.width;
    const h = trueResultCanvas.height;
    const up = document.createElement('canvas');
    up.width = w * factor;
    up.height = h * factor;
    const ctx = up.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(trueResultCanvas, 0, 0, up.width, up.height);
    downloadCanvas(up, `${sourceFileName}-${w}x${h}-${factor}x.png`);
    showToast(`Downloaded ${up.width}×${up.height} (${factor}×) PNG`);
  }

  async function copyTrueToClipboard() {
    if (!sourceImage) return;
    try {
      const blob = await new Promise((resolve) => trueResultCanvas.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('Copied 1:1 PNG to clipboard!');
    } catch {
      showToast('Clipboard copy not supported in this browser.');
    }
  }

  // Event Listeners
  fileInput.addEventListener('change', (e) => {
    if (e.target.files[0]) loadFile(e.target.files[0]);
    fileInput.value = '';
  });

  dropUploadBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
  });

  dropSampleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    generateSimulatedAISample();
  });

  sampleBtn.addEventListener('click', generateSimulatedAISample);

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  // Drag & Drop anywhere on window
  window.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('drag-over');
  });
  window.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
  });

  // Paste from clipboard
  window.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        loadFile(item.getAsFile());
        break;
      }
    }
  });

  // Resolution controls
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const size = parseInt(btn.dataset.size, 10);
      setResolution(size, size);
    });
  });

  lockAspectBtn.addEventListener('click', () => {
    aspectLocked = !aspectLocked;
    lockAspectBtn.classList.toggle('active', aspectLocked);
    lockAspectBtn.setAttribute('aria-pressed', String(aspectLocked));
  });

  targetWidthInput.addEventListener('input', () => {
    if (aspectLocked) targetHeightInput.value = targetWidthInput.value;
    presetBtns.forEach((b) => b.classList.remove('active'));
    processAll();
  });

  targetHeightInput.addEventListener('input', () => {
    if (aspectLocked) targetWidthInput.value = targetHeightInput.value;
    presetBtns.forEach((b) => b.classList.remove('active'));
    processAll();
  });

  // Grid & sampling controls
  samplingMethod.addEventListener('change', processAll);
  showGridToggle.addEventListener('change', processAll);
  showDotsToggle.addEventListener('change', processAll);
  outputGridToggle.addEventListener('change', processAll);

  offsetXInput.addEventListener('input', () => {
    offsetXVal.textContent = `${offsetXInput.value}%`;
    processAll();
  });
  offsetYInput.addEventListener('input', () => {
    offsetYVal.textContent = `${offsetYInput.value}%`;
    processAll();
  });
  cropMarginInput.addEventListener('input', () => {
    marginVal.textContent = `${cropMarginInput.value}%`;
    processAll();
  });

  resetGridBtn.addEventListener('click', () => {
    offsetXInput.value = 0;
    offsetYInput.value = 0;
    cropMarginInput.value = 0;
    offsetXVal.textContent = '0%';
    offsetYVal.textContent = '0%';
    marginVal.textContent = '0%';
    processAll();
  });

  // Palette quantization
  quantizeToggle.addEventListener('change', () => {
    quantizeControls.classList.toggle('disabled', !quantizeToggle.checked);
    processAll();
  });
  maxColorsInput.addEventListener('input', () => {
    maxColorsVal.textContent = maxColorsInput.value;
    processAll();
  });

  // Background removal
  removeBgToggle.addEventListener('change', () => {
    bgControls.classList.toggle('disabled', !removeBgToggle.checked);
    processAll();
  });
  bgColorPicker.addEventListener('input', () => {
    bgColorHex.textContent = bgColorPicker.value.toUpperCase();
    processAll();
  });
  autoBgBtn.addEventListener('click', () => detectCornerBgColor(true));
  bgToleranceInput.addEventListener('input', () => {
    bgToleranceVal.textContent = bgToleranceInput.value;
    processAll();
  });
  bgContiguous.addEventListener('change', processAll);

  // Zoom Box & Reset Crop buttons
  zoomSelectionBtn.addEventListener('click', () => {
    if (!sourceImage) return;
    zoomToSelection = !zoomToSelection;
    lockedZoomView = zoomToSelection ? computeZoomView() : null;
    zoomSelectionBtn.classList.toggle('active', zoomToSelection);
    processAll();
  });

  resetCropBtn.addEventListener('click', () => {
    if (!sourceImage) return;
    cropRect = { x: 0, y: 0, w: sourceImage.width, h: sourceImage.height };
    zoomToSelection = false;
    lockedZoomView = null;
    zoomSelectionBtn.classList.remove('active');
    processAll();
    showToast('Reset selection to full image');
  });

  // Eyedropper & Interactive Crop Box on sourceCanvas
  eyedropperBtn.addEventListener('click', () => {
    eyedropperActive = !eyedropperActive;
    eyedropperBtn.classList.toggle('active', eyedropperActive);
    sourceCanvas.classList.toggle('eyedropper-mode', eyedropperActive);
    eyedropperHint.classList.toggle('hidden', !eyedropperActive);
  });

  sourceCanvas.addEventListener('pointerdown', (e) => {
    if (!sourceImage) return;
    const pt = clientToSource(e.clientX, e.clientY);

    if (eyedropperActive) {
      const cx = Math.max(0, Math.min(sourcePixelData.width - 1, Math.floor(pt.x)));
      const cy = Math.max(0, Math.min(sourcePixelData.height - 1, Math.floor(pt.y)));
      const idx = (cy * sourcePixelData.width + cx) * 4;
      const hex = rgbToHex(
        sourcePixelData.data[idx],
        sourcePixelData.data[idx + 1],
        sourcePixelData.data[idx + 2]
      );
      bgColorPicker.value = hex;
      bgColorHex.textContent = hex;
      removeBgToggle.checked = true;
      bgControls.classList.remove('disabled');

      eyedropperActive = false;
      eyedropperBtn.classList.remove('active');
      sourceCanvas.classList.remove('eyedropper-mode');
      eyedropperHint.classList.add('hidden');

      processAll();
      showToast(`Picked background color ${hex}`);
      return;
    }

    dragMode = hitTestCrop(pt.cx, pt.cy);
    dragStartImgX = pt.x;
    dragStartImgY = pt.y;
    dragStartRect = { ...cropRect };

    if (dragMode === 'draw') {
      const sx = Math.max(0, Math.min(sourceImage.width, pt.x));
      const sy = Math.max(0, Math.min(sourceImage.height, pt.y));
      cropRect = { x: sx, y: sy, w: 4, h: 4 };
    }

    sourceCanvas.setPointerCapture(e.pointerId);
  });

  sourceCanvas.addEventListener('pointermove', (e) => {
    if (!sourceImage) return;
    const pt = clientToSource(e.clientX, e.clientY);

    if (!dragMode) {
      if (eyedropperActive) {
        sourceCanvas.style.cursor = 'crosshair';
        return;
      }
      const hit = hitTestCrop(pt.cx, pt.cy);
      if (hit === 'nw' || hit === 'se') sourceCanvas.style.cursor = 'nwse-resize';
      else if (hit === 'ne' || hit === 'sw') sourceCanvas.style.cursor = 'nesw-resize';
      else if (hit === 'move') sourceCanvas.style.cursor = 'move';
      else sourceCanvas.style.cursor = 'crosshair';
      return;
    }

    const imgW = sourceImage.width;
    const imgH = sourceImage.height;
    const minSize = 4;
    const clampedX = Math.max(0, Math.min(imgW, pt.x));
    const clampedY = Math.max(0, Math.min(imgH, pt.y));

    if (dragMode === 'move') {
      const dx = pt.x - dragStartImgX;
      const dy = pt.y - dragStartImgY;
      cropRect.x = Math.max(0, Math.min(imgW - dragStartRect.w, dragStartRect.x + dx));
      cropRect.y = Math.max(0, Math.min(imgH - dragStartRect.h, dragStartRect.y + dy));
    } else if (dragMode === 'draw') {
      const x1 = Math.max(0, Math.min(imgW, dragStartImgX));
      const y1 = Math.max(0, Math.min(imgH, dragStartImgY));
      const x = Math.min(x1, clampedX);
      const y = Math.min(y1, clampedY);
      cropRect = {
        x,
        y,
        w: Math.max(minSize, Math.abs(clampedX - x1)),
        h: Math.max(minSize, Math.abs(clampedY - y1)),
      };
    } else {
      let left = dragStartRect.x;
      let top = dragStartRect.y;
      let right = dragStartRect.x + dragStartRect.w;
      let bottom = dragStartRect.y + dragStartRect.h;

      if (dragMode === 'nw' || dragMode === 'sw') {
        left = Math.min(right - minSize, clampedX);
      }
      if (dragMode === 'ne' || dragMode === 'se') {
        right = Math.max(left + minSize, clampedX);
      }
      if (dragMode === 'nw' || dragMode === 'ne') {
        top = Math.min(bottom - minSize, clampedY);
      }
      if (dragMode === 'sw' || dragMode === 'se') {
        bottom = Math.max(top + minSize, clampedY);
      }

      cropRect = { x: left, y: top, w: right - left, h: bottom - top };
    }

    processAll();
  });

  sourceCanvas.addEventListener('pointerup', () => {
    const finishedMode = dragMode;
    dragMode = null;
    if (zoomToSelection && finishedMode === 'draw') {
      lockedZoomView = computeZoomView();
      processAll();
    }
  });

  // Output background switcher
  document.querySelectorAll('.bg-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.bg-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      outputViewport.classList.remove('checkerboard', 'bg-dark-mode', 'bg-light-mode', 'bg-magenta-mode');
      const bg = dot.dataset.bg;
      if (bg === 'checkerboard') outputViewport.classList.add('checkerboard');
      else if (bg === 'dark') outputViewport.classList.add('bg-dark-mode');
      else if (bg === 'light') outputViewport.classList.add('bg-light-mode');
      else if (bg === 'magenta') outputViewport.classList.add('bg-magenta-mode');
    });
  });

  // Export buttons
  exportTrueBtn.addEventListener('click', exportTrue);
  exportTrueBtn2.addEventListener('click', exportTrue);
  exportUpscaledBtn.addEventListener('click', exportUpscaled);
  copyBtn.addEventListener('click', copyTrueToClipboard);

  // =========================================================
  // PIXEL EDITOR TAB (Multi-Sheet + Stitch + Expand)
  // =========================================================
  const peBuffer = document.createElement('canvas');
  const peBufCtx = peBuffer.getContext('2d', { willReadFrequently: true });
  let peWidth = 16;
  let peHeight = 16;
  let peImageData = null;
  let peTool = 'pencil'; // 'pencil' | 'eraser' | 'fill' | 'eyedropper'
  let peIsDrawing = false;
  let peActiveButton = 0; // 0 = left, 2 = right (erase)
  let peLastX = -1;
  let peLastY = -1;
  let peHoverX = -1;
  let peHoverY = -1;
  let peHistory = [];
  let peHistoryIdx = -1;
  let peInitialized = false;
  let activeMode = 'converter'; // 'converter' | 'editor' | 'stitch'
  let peStitchSheet = null; // Dedicated modular stitch workspace (separate from individual peSheets!)
  let peLastIndividualSheetId = null;

  // Multi-sheet & Layer state
  const peCompositeCanvas = document.createElement('canvas');
  const peCompositeCtx = peCompositeCanvas.getContext('2d', { willReadFrequently: true });
  let peSheets = [];
  let peActiveSheetId = null;
  let peSheetCounter = 1;
  let peLayerCounter = 1;
  let peLinkGroupCounter = 1;
  let peLayers = []; // [{ id, name, visible, opacity (0..1), data: Uint8ClampedArray }]
  let peActiveLayerId = null;
  let peStrokePainted = new Set();
  let peRegions = []; // [{ x, y, w, h, sourceSheetId, rot, flipH, flipV }]
  let peSelectedRegionIdx = -1;
  let pendingStitchSource = null; // { canvas, name }

  function syncActiveLayerFromBuffer() {
    if (!peActiveLayerId || !peImageData) return;
    const layer = peLayers.find((l) => l.id === peActiveLayerId);
    if (layer) {
      layer.data = new Uint8ClampedArray(peImageData.data);
    }
  }

  function buildCompositeCanvas(layers, w, h) {
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = false;
    const tmp = document.createElement('canvas');
    tmp.width = w;
    tmp.height = h;
    const tCtx = tmp.getContext('2d');
    for (const layer of layers) {
      if (!layer.visible || layer.opacity <= 0) continue;
      const imgData = tCtx.createImageData(w, h);
      imgData.data.set(layer.data);
      tCtx.putImageData(imgData, 0, 0);
      ctx.save();
      ctx.globalAlpha = layer.opacity;
      ctx.drawImage(tmp, 0, 0);
      ctx.restore();
    }
    return out;
  }

  function updatePeComposite() {
    syncActiveLayerFromBuffer();
    peCompositeCanvas.width = peWidth;
    peCompositeCanvas.height = peHeight;
    peCompositeCtx.clearRect(0, 0, peWidth, peHeight);
    if (!peLayers.length) return;
    const comp = buildCompositeCanvas(peLayers, peWidth, peHeight);
    peCompositeCtx.drawImage(comp, 0, 0);
  }

  function startInlineRename(nameEl, currentName, onCommit) {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'inline-rename-input';
    input.value = currentName;
    nameEl.replaceWith(input);
    input.focus();
    input.select();

    let finished = false;
    const finish = (save) => {
      if (finished) return;
      finished = true;
      const trimmed = input.value.trim();
      onCommit(save && trimmed ? trimmed : currentName);
    };

    input.addEventListener('click', (e) => e.stopPropagation());
    input.addEventListener('dblclick', (e) => e.stopPropagation());
    input.addEventListener('blur', () => finish(true));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); finish(true); }
      else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
    });
  }

  function renderLayerList() {
    peLayerList.innerHTML = '';
    const activeLayer = peLayers.find((l) => l.id === peActiveLayerId);
    if (activeLayer) {
      const pct = Math.round(activeLayer.opacity * 100);
      peLayerOpacity.value = pct;
      peLayerOpacityVal.textContent = `${pct}%`;
    }
    peMergeLayerBtn.disabled = peLayers.length <= 1;

    // Display top layer first (reverse order)
    for (let i = peLayers.length - 1; i >= 0; i--) {
      const layer = peLayers[i];
      const item = document.createElement('div');
      item.className = `sheet-item${layer.id === peActiveLayerId ? ' active' : ''}`;
      item.setAttribute('role', 'listitem');

      const info = document.createElement('div');
      info.className = 'sheet-item-info';
      const nameEl = document.createElement('span');
      nameEl.className = 'sheet-item-name';
      nameEl.textContent = layer.name;
      nameEl.title = 'Double-click to rename layer';
      nameEl.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        startInlineRename(nameEl, layer.name, (newName) => {
          layer.name = newName;
          saveActiveSheetState();
          renderLayerList();
        });
      });
      const metaEl = document.createElement('span');
      metaEl.className = 'sheet-item-dims';
      metaEl.textContent = `${Math.round(layer.opacity * 100)}%${layer.visible ? '' : ' (hidden)'}`;
      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const actions = document.createElement('div');
      actions.className = 'sheet-item-actions';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'sheet-icon-btn';
      upBtn.title = 'Move layer up';
      upBtn.textContent = '↑';
      upBtn.disabled = i === peLayers.length - 1;
      upBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (i >= peLayers.length - 1) return;
        syncActiveLayerFromBuffer();
        [peLayers[i], peLayers[i + 1]] = [peLayers[i + 1], peLayers[i]];
        saveActiveSheetState();
        renderPixelEditor();
        renderLayerList();
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'sheet-icon-btn';
      downBtn.title = 'Move layer down';
      downBtn.textContent = '↓';
      downBtn.disabled = i === 0;
      downBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (i <= 0) return;
        syncActiveLayerFromBuffer();
        [peLayers[i], peLayers[i - 1]] = [peLayers[i - 1], peLayers[i]];
        saveActiveSheetState();
        renderPixelEditor();
        renderLayerList();
      });

      const visBtn = document.createElement('button');
      visBtn.type = 'button';
      visBtn.className = `sheet-icon-btn${layer.visible ? '' : ' muted'}`;
      visBtn.title = layer.visible ? 'Hide layer' : 'Show layer';
      visBtn.textContent = '👁';
      visBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        layer.visible = !layer.visible;
        saveActiveSheetState();
        renderPixelEditor();
        renderLayerList();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'sheet-icon-btn danger';
      delBtn.title = 'Delete layer';
      delBtn.textContent = '✕';
      delBtn.disabled = peLayers.length <= 1;
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (peLayers.length <= 1) return;
        const idx = peLayers.findIndex((l) => l.id === layer.id);
        peLayers.splice(idx, 1);
        if (peActiveLayerId === layer.id) {
          activateLayer(peLayers[Math.max(0, idx - 1)].id);
        } else {
          pushPeHistory();
          renderPixelEditor();
          renderLayerList();
        }
      });

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
      actions.appendChild(visBtn);
      actions.appendChild(delBtn);
      item.appendChild(info);
      item.appendChild(actions);

      item.addEventListener('click', () => {
        if (layer.id === peActiveLayerId) return;
        activateLayer(layer.id);
      });
      peLayerList.appendChild(item);
    }
  }

  function activateLayer(layerId) {
    commitSelection(true);
    syncActiveLayerFromBuffer();
    const layer = peLayers.find((l) => l.id === layerId);
    if (!layer) return;
    peActiveLayerId = layer.id;
    peBuffer.width = peWidth;
    peBuffer.height = peHeight;
    peImageData = peBufCtx.createImageData(peWidth, peHeight);
    peImageData.data.set(layer.data);
    peBufCtx.putImageData(peImageData, 0, 0);
    renderPixelEditor();
    renderLayerList();
  }

  // Selection / Warp / Clipboard state
  let peSel = null; // { x, y, w, h, floatCanvas: HTMLCanvasElement | null }
  let peClipboardCanvas = null;
  let peSelDragMode = null; // null | 'draw' | 'move' | 'nw' | 'ne' | 'sw' | 'se'
  let peSelStartX = 0;
  let peSelStartY = 0;
  let peSelStartRect = null;
  let peScale = 16;
  let peManualZoom = null; // null = Fit, otherwise integer pixel scale (2..48)
  let pePanX = 0;
  let pePanY = 0;
  let peSpaceDown = false;
  let peIsPanning = false;
  let pePanStartX = 0;
  let pePanStartY = 0;
  let pePanOriginX = 0;
  let pePanOriginY = 0;

  function applyPePan() {
    if (peCanvasStage) {
      peCanvasStage.style.transform = `translate(${pePanX}px, ${pePanY}px)`;
    }
  }

  function computePeFitScale() {
    const vw = Math.max(200, (peViewport.clientWidth || 520) - 96);
    const vh = Math.max(200, (peViewport.clientHeight || 460) - 96);
    return Math.max(2, Math.min(32, Math.floor(Math.min(vw / peWidth, vh / peHeight))));
  }

  function setPeZoom(newScale) {
    if (newScale === null) {
      peManualZoom = null;
      pePanX = 0;
      pePanY = 0;
      applyPePan();
    } else {
      peManualZoom = Math.max(2, Math.min(48, Math.round(newScale)));
    }
    renderPixelEditor();
  }

  function stepPeZoom(delta) {
    const current = peManualZoom ?? computePeFitScale();
    const step = current >= 16 ? 4 : current >= 8 ? 2 : 1;
    setPeZoom(current + delta * step);
  }

  // Shape / Line preview state
  let peShapeDrag = null; // { tool, x0, y0, x1, y1, shift }

  function isShapeTool(tool) {
    return tool === 'line' || tool === 'rect' || tool === 'ellipse';
  }

  function getShapePixels(tool, x0, y0, x1, y1, shift, filled) {
    const pts = [];
    if (shift) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      if (tool === 'line') {
        const adx = Math.abs(dx), ady = Math.abs(dy);
        if (adx > ady * 2) y1 = y0;
        else if (ady > adx * 2) x1 = x0;
        else {
          const s = Math.max(adx, ady);
          x1 = x0 + Math.sign(dx || 1) * s;
          y1 = y0 + Math.sign(dy || 1) * s;
        }
      } else {
        const s = Math.max(Math.abs(dx), Math.abs(dy));
        x1 = x0 + Math.sign(dx || 1) * s;
        y1 = y0 + Math.sign(dy || 1) * s;
      }
    }

    if (tool === 'line') {
      let cx = x0, cy = y0;
      const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      while (true) {
        pts.push([cx, cy]);
        if (cx === x1 && cy === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) { err -= dy; cx += sx; }
        if (e2 < dx) { err += dx; cy += sy; }
      }
      return pts;
    }

    const minX = Math.min(x0, x1), maxX = Math.max(x0, x1);
    const minY = Math.min(y0, y1), maxY = Math.max(y0, y1);

    if (tool === 'rect') {
      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          if (filled || x === minX || x === maxX || y === minY || y === maxY) {
            pts.push([x, y]);
          }
        }
      }
      return pts;
    }

    // Ellipse (midpoint / equation-based pixel-perfect rasterization)
    const rx = (maxX - minX) / 2;
    const ry = (maxY - minY) / 2;
    const cx = minX + rx;
    const cy = minY + ry;
    if (rx === 0 || ry === 0) {
      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) pts.push([x, y]);
      }
      return pts;
    }

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const nx = (x - cx) / (rx + 0.35);
        const ny = (y - cy) / (ry + 0.35);
        const d = nx * nx + ny * ny;
        if (filled) {
          if (d <= 1.0) pts.push([x, y]);
        } else {
          // Outline: inside outer bound and outside inner bound
          const inX = rx > 1 ? (x - cx) / (rx - 0.65) : 2;
          const inY = ry > 1 ? (y - cy) / (ry - 0.65) : 2;
          const inner = inX * inX + inY * inY;
          if (d <= 1.0 && inner >= 1.0) pts.push([x, y]);
        }
      }
    }
    return pts;
  }

  function updateSelActionsUI() {
    const show = peTool === 'select' || peSel !== null || peClipboardCanvas !== null;
    peSelActions.classList.toggle('hidden', !show);
    const hasSel = peSel !== null;
    peSelCopyBtn.disabled = !hasSel;
    peSelFlipHBtn.disabled = !hasSel;
    peSelFlipVBtn.disabled = !hasSel;
    peSelRotateBtn.disabled = !hasSel;
    peSelDeleteBtn.disabled = !hasSel;
    peSelPasteBtn.disabled = !peClipboardCanvas;
  }

  function liftSelection() {
    if (!peSel || peSel.floatCanvas) return;
    const { x, y, w, h } = peSel;
    if (w <= 0 || h <= 0) return;
    const fc = document.createElement('canvas');
    fc.width = w;
    fc.height = h;
    const fCtx = fc.getContext('2d');
    fCtx.imageSmoothingEnabled = false;
    fCtx.drawImage(peBuffer, x, y, w, h, 0, 0, w, h);
    peSel.floatCanvas = fc;

    // Clear lifted area from peBuffer
    peBufCtx.clearRect(x, y, w, h);
    peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
  }

  function commitSelection(deselect = true) {
    if (!peSel) return;
    if (peSel.floatCanvas) {
      peBufCtx.imageSmoothingEnabled = false;
      peBufCtx.drawImage(
        peSel.floatCanvas,
        0,
        0,
        peSel.floatCanvas.width,
        peSel.floatCanvas.height,
        Math.round(peSel.x),
        Math.round(peSel.y),
        Math.max(1, Math.round(peSel.w)),
        Math.max(1, Math.round(peSel.h))
      );
      peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
      pushPeHistory();
      refreshPePalette();
    }
    if (deselect) {
      peSel = null;
    } else if (peSel.floatCanvas) {
      peSel.floatCanvas = null;
    }
    updateSelActionsUI();
    renderPixelEditor();
  }

  function copySelection() {
    if (!peSel) return;
    const w = Math.max(1, Math.round(peSel.w));
    const h = Math.max(1, Math.round(peSel.h));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    if (peSel.floatCanvas) {
      ctx.drawImage(peSel.floatCanvas, 0, 0, peSel.floatCanvas.width, peSel.floatCanvas.height, 0, 0, w, h);
    } else {
      ctx.drawImage(peBuffer, peSel.x, peSel.y, w, h, 0, 0, w, h);
    }
    peClipboardCanvas = c;
    updateSelActionsUI();
    showToast(`Copied ${w}×${h} selection`);
  }

  function cutSelection() {
    if (!peSel) return;
    copySelection();
    if (!peSel.floatCanvas) {
      peBufCtx.clearRect(peSel.x, peSel.y, peSel.w, peSel.h);
      peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
    }
    peSel = null;
    pushPeHistory();
    refreshPePalette();
    updateSelActionsUI();
    renderPixelEditor();
    showToast('Cut selection');
  }

  function pasteSelection() {
    if (!peClipboardCanvas) return;
    commitSelection(true);
    setPeTool('select');
    const fc = document.createElement('canvas');
    fc.width = peClipboardCanvas.width;
    fc.height = peClipboardCanvas.height;
    fc.getContext('2d').drawImage(peClipboardCanvas, 0, 0);
    const px = Math.max(0, Math.floor((peWidth - fc.width) / 2));
    const py = Math.max(0, Math.floor((peHeight - fc.height) / 2));
    peSel = { x: px, y: py, w: fc.width, h: fc.height, floatCanvas: fc };
    updateSelActionsUI();
    renderPixelEditor();
    showToast(`Pasted ${fc.width}×${fc.height} selection`);
  }

  function deleteSelection() {
    if (!peSel) return;
    if (!peSel.floatCanvas) {
      peBufCtx.clearRect(peSel.x, peSel.y, peSel.w, peSel.h);
      peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
    }
    peSel = null;
    pushPeHistory();
    refreshPePalette();
    updateSelActionsUI();
    renderPixelEditor();
  }

  function transformSelection(kind) {
    if (!peSel) return;
    liftSelection();
    const src = peSel.floatCanvas;
    const dst = document.createElement('canvas');
    if (kind === 'rotate') {
      dst.width = src.height;
      dst.height = src.width;
      const ctx = dst.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.translate(dst.width, 0);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(src, 0, 0);
      const oldW = peSel.w;
      peSel.w = peSel.h;
      peSel.h = oldW;
    } else {
      dst.width = src.width;
      dst.height = src.height;
      const ctx = dst.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      if (kind === 'flipH') {
        ctx.translate(dst.width, 0);
        ctx.scale(-1, 1);
      } else {
        ctx.translate(0, dst.height);
        ctx.scale(1, -1);
      }
      ctx.drawImage(src, 0, 0);
    }
    peSel.floatCanvas = dst;
    renderPixelEditor();
  }

  function hitTestPeSel(cx, cy) {
    if (!peSel) return 'draw';
    const x1 = peSel.x * peScale;
    const y1 = peSel.y * peScale;
    const x2 = (peSel.x + peSel.w) * peScale;
    const y2 = (peSel.y + peSel.h) * peScale;
    const hitR = 11;
    const corners = [
      { id: 'nw', x: x1, y: y1 },
      { id: 'ne', x: x2, y: y1 },
      { id: 'sw', x: x1, y: y2 },
      { id: 'se', x: x2, y: y2 },
    ];
    for (const c of corners) {
      if (Math.hypot(cx - c.x, cy - c.y) <= hitR) return c.id;
    }
    if (cx >= x1 && cx <= x2 && cy >= y1 && cy <= y2) return 'move';
    return 'draw';
  }

  // Helper: copy a sub-rect from srcData (srcW x srcH) into dstData (dstW x dstH)
  function blitPixelRegion(srcData, srcW, sx, sy, w, h, dstData, dstW, dx, dy) {
    for (let row = 0; row < h; row++) {
      const srcRow = (sy + row) * srcW + sx;
      const dstRow = (dy + row) * dstW + dx;
      for (let col = 0; col < w; col++) {
        const sIdx = (srcRow + col) * 4;
        const dIdx = (dstRow + col) * 4;
        dstData[dIdx] = srcData[sIdx];
        dstData[dIdx + 1] = srcData[sIdx + 1];
        dstData[dIdx + 2] = srcData[sIdx + 2];
        dstData[dIdx + 3] = srcData[sIdx + 3];
      }
    }
  }

  // Map local region pixel (lx, ly) in (reg.w x reg.h) -> original sheet pixel (sx, sy)
  // accounting for reg.rot (0|90|180|270), reg.flipH, reg.flipV
  function regionLocalToSource(lx, ly, reg, srcW, srcH) {
    let x = reg.flipH ? reg.w - 1 - lx : lx;
    let y = reg.flipV ? reg.h - 1 - ly : ly;
    const rot = ((reg.rot || 0) % 360 + 360) % 360;
    if (rot === 90) return [y, srcH - 1 - x];
    if (rot === 180) return [srcW - 1 - x, srcH - 1 - y];
    if (rot === 270) return [srcW - 1 - y, x];
    return [x, y];
  }

  function regionDiffers(dataA, aW, reg, dataB, srcW, srcH) {
    const rot = ((reg.rot || 0) % 360 + 360) % 360;
    const expectedW = rot === 90 || rot === 270 ? srcH : srcW;
    const expectedH = rot === 90 || rot === 270 ? srcW : srcH;
    if (reg.w !== expectedW || reg.h !== expectedH) return false;
    for (let ly = 0; ly < reg.h; ly++) {
      for (let lx = 0; lx < reg.w; lx++) {
        const [sx, sy] = regionLocalToSource(lx, ly, reg, srcW, srcH);
        const aIdx = ((reg.y + ly) * aW + (reg.x + lx)) * 4;
        const bIdx = (sy * srcW + sx) * 4;
        if (
          dataA[aIdx] !== dataB[bIdx] ||
          dataA[aIdx + 1] !== dataB[bIdx + 1] ||
          dataA[aIdx + 2] !== dataB[bIdx + 2] ||
          dataA[aIdx + 3] !== dataB[bIdx + 3]
        ) {
          return true;
        }
      }
    }
    return false;
  }

  // Copy from composite region -> original sheet (un-rotating/un-flipping)
  function blitRegionToSource(compData, compW, reg, srcData, srcW, srcH) {
    for (let ly = 0; ly < reg.h; ly++) {
      for (let lx = 0; lx < reg.w; lx++) {
        const [sx, sy] = regionLocalToSource(lx, ly, reg, srcW, srcH);
        const cIdx = ((reg.y + ly) * compW + (reg.x + lx)) * 4;
        const sIdx = (sy * srcW + sx) * 4;
        srcData[sIdx] = compData[cIdx];
        srcData[sIdx + 1] = compData[cIdx + 1];
        srcData[sIdx + 2] = compData[cIdx + 2];
        srcData[sIdx + 3] = compData[cIdx + 3];
      }
    }
  }

  // Copy from original sheet -> composite region (applying rotation/flip)
  function blitSourceToRegion(srcData, srcW, srcH, compData, compW, reg) {
    for (let ly = 0; ly < reg.h; ly++) {
      for (let lx = 0; lx < reg.w; lx++) {
        const [sx, sy] = regionLocalToSource(lx, ly, reg, srcW, srcH);
        const cIdx = ((reg.y + ly) * compW + (reg.x + lx)) * 4;
        const sIdx = (sy * srcW + sx) * 4;
        compData[cIdx] = srcData[sIdx];
        compData[cIdx + 1] = srcData[sIdx + 1];
        compData[cIdx + 2] = srcData[sIdx + 2];
        compData[cIdx + 3] = srcData[sIdx + 3];
      }
    }
  }

  function saveActiveSheetState() {
    if (!peActiveSheetId || !peImageData) return;
    const isStitch = peActiveSheetId === '__stitch__';
    const sheet = isStitch ? peStitchSheet : peSheets.find((s) => s.id === peActiveSheetId);
    if (!sheet) return;
    syncActiveLayerFromBuffer();
    updatePeComposite();
    const syncedData = new Uint8ClampedArray(peCompositeCtx.getImageData(0, 0, peWidth, peHeight).data);
    const syncedLayers = peLayers.map((l) => ({ ...l, data: new Uint8ClampedArray(l.data) }));
    const syncedRegions = peRegions.map((r) => ({ ...r }));
    const targets = isStitch
      ? [peStitchSheet]
      : sheet.linkGroupId
        ? peSheets.filter((s) => s.linkGroupId === sheet.linkGroupId)
        : [sheet];

    // 1. Outward sync (diff-aware & rotation-aware): sync edits made in Stitch Workspace
    //    back to the individual original sheets (without altering their dimensions!)
    const updatedSourceIds = new Set();
    for (const reg of syncedRegions) {
      if (!reg.sourceSheetId || updatedSourceIds.has(reg.sourceSheetId)) continue;
      const orig = peSheets.find((s) => s.id === reg.sourceSheetId);
      if (!orig || orig.id === sheet.id) continue;
      if (!regionDiffers(syncedData, peWidth, reg, orig.data, orig.width, orig.height)) continue;

      const origTargets = orig.linkGroupId
        ? peSheets.filter((s) => s.linkGroupId === orig.linkGroupId)
        : [orig];
      for (const ot of origTargets) {
        blitRegionToSource(syncedData, peWidth, reg, ot.data, ot.width, ot.height);
        // Also update the active layer of the individual sheet so switching to it shows the edit!
        if (Array.isArray(ot.layers) && ot.layers.length > 0) {
          const targetLayer = ot.layers.find((l) => l.id === ot.activeLayerId) || ot.layers[ot.layers.length - 1];
          targetLayer.data = new Uint8ClampedArray(ot.data);
        }
        if (ot.history && ot.history[ot.historyIdx]) {
          ot.history[ot.historyIdx].data = new Uint8ClampedArray(ot.data);
        }
      }
      updatedSourceIds.add(reg.sourceSheetId);
    }

    // Mirror any updated sourceSheetId to sibling regions on the active Stitch Workspace
    if (updatedSourceIds.size > 0) {
      let mirrored = false;
      for (const reg of syncedRegions) {
        if (!reg.sourceSheetId || !updatedSourceIds.has(reg.sourceSheetId)) continue;
        const orig = peSheets.find((s) => s.id === reg.sourceSheetId);
        if (!orig) continue;
        if (regionDiffers(syncedData, peWidth, reg, orig.data, orig.width, orig.height)) {
          blitSourceToRegion(orig.data, orig.width, orig.height, syncedData, peWidth, reg);
          mirrored = true;
        }
      }
      if (mirrored) {
        peImageData.data.set(syncedData);
        peBufCtx.putImageData(peImageData, 0, 0);
        syncActiveLayerFromBuffer();
      }
    }

    for (const t of targets) {
      t.width = peWidth;
      t.height = peHeight;
      t.data = new Uint8ClampedArray(syncedData);
      t.layers = syncedLayers.map((l) => ({ ...l, data: new Uint8ClampedArray(l.data) }));
      t.activeLayerId = peActiveLayerId;
      t.regions = syncedRegions.map((r) => ({ ...r }));
      t.history = peHistory;
      t.historyIdx = peHistoryIdx;
    }

    // 2. Inward sync: if editing an individual sheet, reflect edits into Stitch Workspace
    if (!isStitch && peStitchSheet && peStitchSheet.regions) {
      const myIds = new Set(targets.map((t) => t.id));
      for (const reg of peStitchSheet.regions) {
        if (!reg.sourceSheetId || !myIds.has(reg.sourceSheetId)) continue;
        const rot = ((reg.rot || 0) % 360 + 360) % 360;
        const expectedW = rot === 90 || rot === 270 ? peHeight : peWidth;
        const expectedH = rot === 90 || rot === 270 ? peWidth : peHeight;
        if (reg.w === expectedW && reg.h === expectedH) {
          blitSourceToRegion(syncedData, peWidth, peHeight, peStitchSheet.data, peStitchSheet.width, reg);
          if (Array.isArray(peStitchSheet.layers) && peStitchSheet.layers.length > 0) {
            peStitchSheet.layers[0].data = new Uint8ClampedArray(peStitchSheet.data);
          }
          if (peStitchSheet.history && peStitchSheet.history[peStitchSheet.historyIdx]) {
            peStitchSheet.history[peStitchSheet.historyIdx].data = new Uint8ClampedArray(peStitchSheet.data);
          }
        }
      }
    }
  }

  function ensureStitchSheetInitialized() {
    if (peStitchSheet) return;
    if (peSheets.length === 0) {
      createBlankSheet(16, 16, 'Sheet 1');
    }
    const base = peSheets.find((s) => s.id === peLastIndividualSheetId) || peSheets[0];
    const initRegions = [{ x: 0, y: 0, w: base.width, h: base.height, sourceSheetId: base.id, rot: 0, flipH: false, flipV: false }];
    const lid = `layer-stitch-${Date.now()}`;
    peStitchSheet = {
      id: '__stitch__',
      name: 'Stitch Workspace',
      linkGroupId: null,
      width: base.width,
      height: base.height,
      data: new Uint8ClampedArray(base.data),
      layers: [{ id: lid, name: 'Stitch Canvas', visible: true, opacity: 1, data: new Uint8ClampedArray(base.data) }],
      activeLayerId: lid,
      regions: initRegions,
      history: [{ width: base.width, height: base.height, data: new Uint8ClampedArray(base.data), regions: initRegions }],
      historyIdx: 0,
    };
  }

  function loadSheetIntoEditor(sheet) {
    peActiveSheetId = sheet.id;
    if (sheet.id !== '__stitch__') peLastIndividualSheetId = sheet.id;
    peWidth = sheet.width;
    peHeight = sheet.height;
    peRegions = sheet.regions ? sheet.regions.map((r) => ({ ...r })) : [{ x: 0, y: 0, w: peWidth, h: peHeight }];

    if (Array.isArray(sheet.layers) && sheet.layers.length > 0) {
      peLayers = sheet.layers.map((l) => ({ ...l, data: new Uint8ClampedArray(l.data) }));
      peActiveLayerId = peLayers.some((l) => l.id === sheet.activeLayerId)
        ? sheet.activeLayerId
        : peLayers[peLayers.length - 1].id;
    } else {
      const lid = `layer-${Date.now()}-${peLayerCounter++}`;
      peLayers = [{ id: lid, name: 'Layer 1', visible: true, opacity: 1, data: new Uint8ClampedArray(sheet.data) }];
      peActiveLayerId = lid;
    }

    const activeLayer = peLayers.find((l) => l.id === peActiveLayerId) || peLayers[0];
    peBuffer.width = peWidth;
    peBuffer.height = peHeight;
    peImageData = peBufCtx.createImageData(peWidth, peHeight);
    peImageData.data.set(activeLayer.data);
    peBufCtx.putImageData(peImageData, 0, 0);
    peHistory = sheet.history;
    peHistoryIdx = sheet.historyIdx;
    peInitialized = true;
    peSelectedRegionIdx = -1;
    updatePeHistoryButtons();
    renderPixelEditor();
    refreshPePalette();
    renderSheetList();
    renderLayerList();
  }

  function activateSheet(id) {
    commitSelection(true);
    saveActiveSheetState();
    const sheet = peSheets.find((s) => s.id === id);
    if (!sheet) return;
    if (activeMode === 'stitch') {
      // Clicking an individual sheet in the list switches back to Pixel Editor to edit it individually
      activeMode = 'editor';
      updateWorkspaceTabUI();
    }
    loadSheetIntoEditor(sheet);
  }

  function createSheetFromCanvas(srcCanvas, name) {
    saveActiveSheetState();
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const tmp = document.createElement('canvas');
    tmp.width = w;
    tmp.height = h;
    const tCtx = tmp.getContext('2d', { willReadFrequently: true });
    tCtx.drawImage(srcCanvas, 0, 0);
    const imgData = tCtx.getImageData(0, 0, w, h);

    const id = `sheet-${Date.now()}-${peSheetCounter++}`;
    const initRegions = [{ x: 0, y: 0, w, h }];
    const sheet = {
      id,
      name: name || `Sheet ${peSheets.length + 1}`,
      linkGroupId: null,
      width: w,
      height: h,
      data: new Uint8ClampedArray(imgData.data),
      regions: initRegions,
      history: [{ width: w, height: h, data: new Uint8ClampedArray(imgData.data), regions: initRegions }],
      historyIdx: 0,
    };
    peSheets.push(sheet);
    activateSheet(id);
  }

  function duplicateSheetById(id) {
    saveActiveSheetState();
    const src = peSheets.find((s) => s.id === id);
    if (!src) return;
    const newId = `sheet-${Date.now()}-${peSheetCounter++}`;
    const clonedLayers =
      Array.isArray(src.layers) && src.layers.length > 0
        ? src.layers.map((l) => ({
            ...l,
            id: `layer-${Date.now()}-${peLayerCounter++}`,
            data: new Uint8ClampedArray(l.data),
          }))
        : null;
    const initRegions = [{ x: 0, y: 0, w: src.width, h: src.height }];
    const copy = {
      id: newId,
      name: `${src.name} Copy`,
      linkGroupId: null,
      width: src.width,
      height: src.height,
      data: new Uint8ClampedArray(src.data),
      layers: clonedLayers,
      activeLayerId: clonedLayers ? clonedLayers[clonedLayers.length - 1].id : null,
      regions: initRegions,
      history: [{ width: src.width, height: src.height, data: new Uint8ClampedArray(src.data), regions: initRegions }],
      historyIdx: 0,
    };
    peSheets.push(copy);
    activateSheet(newId);
    showToast(`Duplicated "${src.name}"`);
  }

  function createBlankSheet(w, h, name) {
    const blank = document.createElement('canvas');
    blank.width = w;
    blank.height = h;
    createSheetFromCanvas(blank, name || `Blank ${w}×${h}`);
  }

  function downloadSheetById(id) {
    saveActiveSheetState();
    const sheet = peSheets.find((s) => s.id === id);
    if (!sheet) return;
    const c = document.createElement('canvas');
    c.width = sheet.width;
    c.height = sheet.height;
    const ctx = c.getContext('2d');
    const imgData = ctx.createImageData(sheet.width, sheet.height);
    imgData.data.set(sheet.data);
    ctx.putImageData(imgData, 0, 0);
    const safeName = sheet.name.replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    downloadCanvas(c, `${safeName}-${sheet.width}x${sheet.height}.png`);
    showToast(`Downloaded ${sheet.name} (${sheet.width}×${sheet.height})`);
  }

  function deleteSheetById(id) {
    const idx = peSheets.findIndex((s) => s.id === id);
    if (idx === -1) return;
    const removed = peSheets[idx];
    peSheets.splice(idx, 1);
    if (peSheets.length === 0) {
      peActiveSheetId = null;
      createBlankSheet(16, 16, 'Sheet 1');
    } else if (peActiveSheetId === id) {
      peActiveSheetId = null;
      activateSheet(peSheets[Math.max(0, idx - 1)].id);
    } else {
      renderSheetList();
    }
    showToast(`Deleted "${removed.name}"`);
  }

  function renderSheetList() {
    saveActiveSheetState();
    peSheetList.innerHTML = '';
    for (const sheet of peSheets) {
      const item = document.createElement('div');
      item.className = `sheet-item${sheet.id === peActiveSheetId ? ' active' : ''}`;
      item.setAttribute('role', 'listitem');

      const info = document.createElement('div');
      info.className = 'sheet-item-info';
      const nameEl = document.createElement('span');
      nameEl.className = 'sheet-item-name';
      nameEl.textContent = sheet.linkGroupId ? `🔗 ${sheet.name}` : sheet.name;
      nameEl.title = 'Double-click to rename sheet';
      nameEl.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        startInlineRename(nameEl, sheet.name, (newName) => {
          sheet.name = newName;
          renderSheetList();
        });
      });
      const dimsEl = document.createElement('span');
      dimsEl.className = 'sheet-item-dims';
      dimsEl.textContent = `${sheet.width} × ${sheet.height} px`;
      info.appendChild(nameEl);
      info.appendChild(dimsEl);

      const actions = document.createElement('div');
      actions.className = 'sheet-item-actions';

      const attachBtn = document.createElement('button');
      attachBtn.type = 'button';
      attachBtn.className = 'sheet-icon-btn';
      attachBtn.title = 'Attach / stitch this sheet onto the active sheet';
      attachBtn.textContent = '⊞';
      attachBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        saveActiveSheetState();
        const c = document.createElement('canvas');
        c.width = sheet.width;
        c.height = sheet.height;
        const ctx = c.getContext('2d');
        const imgData = ctx.createImageData(sheet.width, sheet.height);
        imgData.data.set(sheet.data);
        ctx.putImageData(imgData, 0, 0);
        openStitchDialog(c, sheet.name, sheet.id);
      });

      const dupBtn = document.createElement('button');
      dupBtn.type = 'button';
      dupBtn.className = 'sheet-icon-btn';
      dupBtn.title = 'Duplicate sheet';
      dupBtn.textContent = '⧉';
      dupBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        duplicateSheetById(sheet.id);
      });

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'sheet-icon-btn';
      dlBtn.title = 'Download this sheet (1:1 PNG)';
      dlBtn.textContent = '⬇';
      dlBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadSheetById(sheet.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'sheet-icon-btn danger';
      delBtn.title = 'Delete this sheet';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteSheetById(sheet.id);
      });

      actions.appendChild(attachBtn);
      actions.appendChild(dupBtn);
      actions.appendChild(dlBtn);
      actions.appendChild(delBtn);
      item.appendChild(info);
      item.appendChild(actions);

      item.addEventListener('click', () => {
        if (sheet.id === peActiveSheetId && activeMode === 'editor') return;
        activateSheet(sheet.id);
      });
      peSheetList.appendChild(item);
    }
  }

  function stitchCanvasOntoActive(srcCanvas, direction, sourceSheetId = null, anchorRegion = null) {
    if (!peInitialized) {
      createSheetFromCanvas(srcCanvas, 'Stitched');
      return;
    }
    const sw = srcCanvas.width;
    const sh = srcCanvas.height;
    let rawNewX = 0;
    let rawNewY = 0;

    if (anchorRegion) {
      if (direction === 'left') {
        rawNewX = anchorRegion.x - sw;
        rawNewY = anchorRegion.y;
      } else if (direction === 'right') {
        rawNewX = anchorRegion.x + anchorRegion.w;
        rawNewY = anchorRegion.y;
      } else if (direction === 'top') {
        rawNewX = anchorRegion.x;
        rawNewY = anchorRegion.y - sh;
      } else if (direction === 'bottom') {
        rawNewX = anchorRegion.x;
        rawNewY = anchorRegion.y + anchorRegion.h;
      }
    } else {
      if (direction === 'left') {
        rawNewX = -sw;
        rawNewY = 0;
      } else if (direction === 'right') {
        rawNewX = peWidth;
        rawNewY = 0;
      } else if (direction === 'top') {
        rawNewX = 0;
        rawNewY = -sh;
      } else if (direction === 'bottom') {
        rawNewX = 0;
        rawNewY = peHeight;
      }
    }

    const minX = Math.min(0, rawNewX);
    const minY = Math.min(0, rawNewY);
    const maxX = Math.max(peWidth, rawNewX + sw);
    const maxY = Math.max(peHeight, rawNewY + sh);

    const newW = maxX - minX;
    const newH = maxY - minY;
    const oldX = -minX;
    const oldY = -minY;
    const newX = rawNewX - minX;
    const newY = rawNewY - minY;

    const merged = document.createElement('canvas');
    merged.width = newW;
    merged.height = newH;
    const mCtx = merged.getContext('2d', { willReadFrequently: true });
    mCtx.imageSmoothingEnabled = false;
    mCtx.drawImage(peBuffer, oldX, oldY);
    mCtx.drawImage(srcCanvas, newX, newY);

    peWidth = newW;
    peHeight = newH;
    peRegions = peRegions.map((r) => ({ ...r, x: r.x + oldX, y: r.y + oldY }));
    peRegions.push({ x: newX, y: newY, w: sw, h: sh, sourceSheetId });
    peBuffer.width = newW;
    peBuffer.height = newH;
    peBufCtx.clearRect(0, 0, newW, newH);
    peBufCtx.drawImage(merged, 0, 0);
    peImageData = peBufCtx.getImageData(0, 0, newW, newH);

    pushPeHistory();
    renderPixelEditor();
    refreshPePalette();
    renderSheetList();
  }

  function expandActiveBlank(direction, amount, anchorRegion = null) {
    if (!peInitialized || amount <= 0) return;
    const blank = document.createElement('canvas');
    if (direction === 'left' || direction === 'right') {
      blank.width = amount;
      blank.height = anchorRegion ? anchorRegion.h : peHeight;
    } else {
      blank.width = anchorRegion ? anchorRegion.w : peWidth;
      blank.height = amount;
    }
    stitchCanvasOntoActive(blank, direction, null, anchorRegion);
    showToast(`Expanded ${amount}px to ${direction} (${peWidth}×${peHeight})`);
  }

  function openStitchDialog(srcCanvas, name, sourceSheetId = null) {
    if (!peInitialized || peSheets.length === 0) {
      createSheetFromCanvas(srcCanvas, name);
      return;
    }
    pendingStitchSource = { canvas: srcCanvas, name, sourceSheetId };
    stitchDialogInfo.textContent = `Image: ${name} (${srcCanvas.width}×${srcCanvas.height} px)`;
    stitchDialog.showModal();
  }

  function updateWorkspaceTabUI() {
    const isConv = activeMode === 'converter';
    const isEditor = activeMode === 'editor';
    const isStitch = activeMode === 'stitch';

    tabConverter.classList.toggle('active', isConv);
    tabConverter.setAttribute('aria-selected', String(isConv));
    tabEditor.classList.toggle('active', isEditor);
    tabEditor.setAttribute('aria-selected', String(isEditor));
    tabStitch.classList.toggle('active', isStitch);
    tabStitch.setAttribute('aria-selected', String(isStitch));

    converterWorkspace.classList.toggle('hidden', !isConv);
    pixelEditorWorkspace.classList.toggle('hidden', isConv);

    peWorkspaceTitle.textContent = isStitch ? 'Stitch Workspace' : 'Pixel Editor';
    peSheetTintWrap.classList.toggle('hidden', !isStitch);
    peSheetEdgesWrap.classList.toggle('hidden', !isStitch);
    peLayersSection.classList.toggle('hidden', isStitch);
    peExpandSection.classList.toggle('hidden', isStitch);
    if (!isStitch && peTool === 'sheet') {
      setPeTool('pencil');
    }
  }

  function switchTab(mode) {
    if (peInitialized) {
      commitSelection(true);
      saveActiveSheetState();
    }
    activeMode = mode;
    updateWorkspaceTabUI();

    if (mode === 'editor') {
      if (!peInitialized || peSheets.length === 0) {
        if (sourceImage && trueResultCanvas.width > 0) {
          createSheetFromCanvas(trueResultCanvas, sourceFileName);
        } else {
          createBlankSheet(16, 16, 'Sheet 1');
        }
      } else {
        const target = peSheets.find((s) => s.id === peLastIndividualSheetId) || peSheets[0];
        loadSheetIntoEditor(target);
      }
    } else if (mode === 'stitch') {
      if (peSheets.length === 0) {
        if (sourceImage && trueResultCanvas.width > 0) {
          createSheetFromCanvas(trueResultCanvas, sourceFileName);
        } else {
          createBlankSheet(16, 16, 'Sheet 1');
        }
      }
      ensureStitchSheetInitialized();
      loadSheetIntoEditor(peStitchSheet);
    }
  }

  function pushPeHistory() {
    if (!peImageData) return;
    if (peHistoryIdx < peHistory.length - 1) {
      peHistory = peHistory.slice(0, peHistoryIdx + 1);
    }
    peHistory.push({
      width: peWidth,
      height: peHeight,
      data: new Uint8ClampedArray(peImageData.data),
      regions: peRegions.map((r) => ({ ...r })),
    });
    if (peHistory.length > 40) {
      peHistory.shift();
    } else {
      peHistoryIdx++;
    }
    saveActiveSheetState();
    updatePeHistoryButtons();
  }

  function updatePeHistoryButtons() {
    peUndoBtn.disabled = peHistoryIdx <= 0;
    peRedoBtn.disabled = peHistoryIdx >= peHistory.length - 1;
  }

  function applyHistoryEntry(entry) {
    peWidth = entry.width;
    peHeight = entry.height;
    peRegions = entry.regions ? entry.regions.map((r) => ({ ...r })) : [{ x: 0, y: 0, w: peWidth, h: peHeight }];
    peBuffer.width = peWidth;
    peBuffer.height = peHeight;
    peImageData = peBufCtx.createImageData(peWidth, peHeight);
    peImageData.data.set(entry.data);
    peBufCtx.putImageData(peImageData, 0, 0);
    saveActiveSheetState();
    updatePeHistoryButtons();
    renderPixelEditor();
    refreshPePalette();
    renderSheetList();
  }

  function peUndo() {
    // If a selection is currently floating (mid-move/warp), cancel it and restore current snapshot
    if (peSel && peSel.floatCanvas) {
      peSel = null;
      updateSelActionsUI();
      if (peHistory[peHistoryIdx]) applyHistoryEntry(peHistory[peHistoryIdx]);
      return;
    }
    peSel = null;
    updateSelActionsUI();
    if (peHistoryIdx <= 0) return;
    peHistoryIdx--;
    applyHistoryEntry(peHistory[peHistoryIdx]);
  }

  function peRedo() {
    if (peSel && peSel.floatCanvas) {
      peSel = null;
      updateSelActionsUI();
    }
    if (peHistoryIdx >= peHistory.length - 1) return;
    peHistoryIdx++;
    applyHistoryEntry(peHistory[peHistoryIdx]);
  }

  function updateRegionActionsUI() {
    const show = peTool === 'sheet';
    peRegionActions.classList.toggle('hidden', !show);
    const valid = peSelectedRegionIdx >= 0 && peSelectedRegionIdx < peRegions.length;
    peRegRotBtn.disabled = !valid;
    peRegFlipHBtn.disabled = !valid;
    peRegFlipVBtn.disabled = !valid;
    peRegRemoveBtn.disabled = !valid || peRegions.length <= 1;
  }

  function transformSelectedRegion(kind) {
    if (peSelectedRegionIdx < 0 || peSelectedRegionIdx >= peRegions.length) return;
    const reg = peRegions[peSelectedRegionIdx];
    const orig = reg.sourceSheetId ? peSheets.find((s) => s.id === reg.sourceSheetId) : null;

    if (kind === 'rotate') {
      if (reg.w !== reg.h) {
        showToast('Non-square region rotation is best on square tiles (e.g. 16×16, 32×32).');
        return;
      }
      reg.rot = ((reg.rot || 0) + 90) % 360;
    } else if (kind === 'flipH') {
      reg.flipH = !reg.flipH;
    } else if (kind === 'flipV') {
      reg.flipV = !reg.flipV;
    }

    if (orig) {
      // Re-render region directly from original sheet with the new rotation/flip
      // (Original sheet is completely untouched!)
      blitSourceToRegion(orig.data, orig.width, orig.height, peImageData.data, peWidth, reg);
      peBufCtx.putImageData(peImageData, 0, 0);
    } else {
      // Standalone region (no sourceSheetId): transform pixels in place
      const tmp = document.createElement('canvas');
      tmp.width = reg.w;
      tmp.height = reg.h;
      const tCtx = tmp.getContext('2d');
      tCtx.imageSmoothingEnabled = false;
      tCtx.drawImage(peBuffer, reg.x, reg.y, reg.w, reg.h, 0, 0, reg.w, reg.h);

      peBufCtx.save();
      peBufCtx.clearRect(reg.x, reg.y, reg.w, reg.h);
      peBufCtx.imageSmoothingEnabled = false;
      peBufCtx.translate(reg.x + reg.w / 2, reg.y + reg.h / 2);
      if (kind === 'rotate') peBufCtx.rotate(Math.PI / 2);
      else if (kind === 'flipH') peBufCtx.scale(-1, 1);
      else if (kind === 'flipV') peBufCtx.scale(1, -1);
      peBufCtx.drawImage(tmp, -reg.w / 2, -reg.h / 2);
      peBufCtx.restore();
      peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
    }

    pushPeHistory();
    renderPixelEditor();
    showToast(`Transformed sheet instance (${reg.rot || 0}°${reg.flipH ? ' FlipH' : ''}${reg.flipV ? ' FlipV' : ''}) — original unchanged`);
  }

  function removeSelectedRegion() {
    if (peSelectedRegionIdx < 0 || peSelectedRegionIdx >= peRegions.length || peRegions.length <= 1) return;
    const removed = peRegions.splice(peSelectedRegionIdx, 1)[0];
    peSelectedRegionIdx = -1;

    // Clear removed region then tightly re-crop canvas to remaining regions
    peBufCtx.clearRect(removed.x, removed.y, removed.w, removed.h);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const r of peRegions) {
      if (r.x < minX) minX = r.x;
      if (r.y < minY) minY = r.y;
      if (r.x + r.w > maxX) maxX = r.x + r.w;
      if (r.y + r.h > maxY) maxY = r.y + r.h;
    }
    const newW = Math.max(1, maxX - minX);
    const newH = Math.max(1, maxY - minY);
    const cropped = document.createElement('canvas');
    cropped.width = newW;
    cropped.height = newH;
    cropped.getContext('2d').drawImage(peBuffer, minX, minY, newW, newH, 0, 0, newW, newH);

    peWidth = newW;
    peHeight = newH;
    peRegions = peRegions.map((r) => ({ ...r, x: r.x - minX, y: r.y - minY }));
    peBuffer.width = newW;
    peBuffer.height = newH;
    peBufCtx.clearRect(0, 0, newW, newH);
    peBufCtx.drawImage(cropped, 0, 0);
    peImageData = peBufCtx.getImageData(0, 0, newW, newH);

    pushPeHistory();
    updateRegionActionsUI();
    renderPixelEditor();
    refreshPePalette();
    renderSheetList();
    showToast('Removed sheet instance from canvas');
  }

  function setPeTool(tool) {
    if (peTool === 'select' && tool !== 'select') {
      commitSelection(true);
    }
    peTool = tool;
    if (tool !== 'sheet') peSelectedRegionIdx = -1;
    else if (peSelectedRegionIdx < 0 && peRegions.length > 0) peSelectedRegionIdx = 0;
    peToolBtns.forEach((b) => b.classList.toggle('active', b.dataset.tool === tool));
    peFillOptions.classList.toggle('hidden', tool !== 'fill');
    peShapeOptions.classList.toggle('hidden', tool !== 'rect' && tool !== 'ellipse');
    updateSelActionsUI();
    updateRegionActionsUI();
    renderPixelEditor();
  }

  function setPeColor(hex) {
    const upper = hex.toUpperCase();
    peColorPicker.value = upper;
    peColorHex.textContent = upper;
  }

  function renderPixelEditor() {
    if (!peImageData) return;
    peSizeBadge.textContent = `${peWidth} × ${peHeight} px`;

    peScale = peManualZoom !== null ? peManualZoom : computePeFitScale();
    const scale = peScale;
    peZoomLabel.textContent = peManualZoom !== null ? `${scale}×` : `Fit (${scale}×)`;
    peCanvas.width = peWidth * scale;
    peCanvas.height = peHeight * scale;

    peCtx.imageSmoothingEnabled = false;
    peCtx.clearRect(0, 0, peCanvas.width, peCanvas.height);

    // Draw true 2D checkerboard background tint per stitched/expanded sheet region
    // so adjacent sheets (horizontally or vertically) always alternate light/dark!
    if (peRegions.length > 1 && peSheetTintToggle.checked) {
      peCtx.save();
      peRegions.forEach((reg) => {
        const col = Math.round(reg.x / Math.max(1, reg.w));
        const row = Math.round(reg.y / Math.max(1, reg.h));
        if ((col + row) % 2 === 1) {
          peCtx.fillStyle = 'rgba(0, 0, 0, 0.28)';
          peCtx.fillRect(reg.x * scale, reg.y * scale, reg.w * scale, reg.h * scale);
        }
      });
      peCtx.restore();
    }

    updatePeComposite();
    peCtx.drawImage(peCompositeCanvas, 0, 0, peCanvas.width, peCanvas.height);

    // Draw floating selection (if lifted/warped/pasted)
    if (peSel && peSel.floatCanvas) {
      peCtx.imageSmoothingEnabled = false;
      peCtx.drawImage(
        peSel.floatCanvas,
        0,
        0,
        peSel.floatCanvas.width,
        peSel.floatCanvas.height,
        Math.round(peSel.x) * scale,
        Math.round(peSel.y) * scale,
        Math.max(1, Math.round(peSel.w)) * scale,
        Math.max(1, Math.round(peSel.h)) * scale
      );
    }

    if (peGridToggle.checked && scale >= 5) {
      peCtx.save();
      peCtx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      peCtx.lineWidth = 1;
      for (let x = 1; x < peWidth; x++) {
        const px = x * scale + 0.5;
        peCtx.beginPath();
        peCtx.moveTo(px, 0);
        peCtx.lineTo(px, peCanvas.height);
        peCtx.stroke();
      }
      for (let y = 1; y < peHeight; y++) {
        const py = y * scale + 0.5;
        peCtx.beginPath();
        peCtx.moveTo(0, py);
        peCtx.lineTo(peCanvas.width, py);
        peCtx.stroke();
      }
      peCtx.restore();
    }

    // Draw live shape / line preview while dragging
    if (peShapeDrag) {
      const pts = getShapePixels(
        peShapeDrag.tool,
        peShapeDrag.x0,
        peShapeDrag.y0,
        peShapeDrag.x1,
        peShapeDrag.y1,
        peShapeDrag.shift,
        peShapeFilled.checked
      );
      peCtx.save();
      peCtx.globalAlpha = (parseInt(peBrushOpacity.value, 10) || 100) / 100;
      peCtx.fillStyle = peColorPicker.value;
      for (const [px, py] of pts) {
        for (const [mx, my] of getMirroredPoints(px, py)) {
          if (mx >= 0 && mx < peWidth && my >= 0 && my < peHeight) {
            peCtx.fillRect(mx * scale, my * scale, scale, scale);
          }
        }
      }
      peCtx.restore();
    }

    // Draw subtle region boundary lines when multiple sheets are stitched
    if (peRegions.length > 1 && peSheetEdgesToggle.checked) {
      peCtx.save();
      peCtx.strokeStyle = 'rgba(108, 140, 255, 0.5)';
      peCtx.lineWidth = 1;
      peCtx.setLineDash([3, 3]);
      peRegions.forEach((reg) => {
        peCtx.strokeRect(
          reg.x * scale + 0.5,
          reg.y * scale + 0.5,
          reg.w * scale - 1,
          reg.h * scale - 1
        );
      });
      peCtx.restore();
    }

    // Draw selected region highlight when Sheet Selector tool is active
    if (peTool === 'sheet' && peSelectedRegionIdx >= 0 && peSelectedRegionIdx < peRegions.length) {
      const reg = peRegions[peSelectedRegionIdx];
      peCtx.save();
      peCtx.strokeStyle = '#facc15';
      peCtx.lineWidth = 2.5;
      peCtx.strokeRect(
        reg.x * scale + 1.25,
        reg.y * scale + 1.25,
        reg.w * scale - 2.5,
        reg.h * scale - 2.5
      );
      peCtx.restore();
    }

    // Draw selection marquee + 4 corner warp handles
    if (peSel) {
      const sx = Math.round(peSel.x) * scale;
      const sy = Math.round(peSel.y) * scale;
      const sw = Math.max(1, Math.round(peSel.w)) * scale;
      const sh = Math.max(1, Math.round(peSel.h)) * scale;

      peCtx.save();
      peCtx.strokeStyle = '#ffffff';
      peCtx.lineWidth = 1.5;
      peCtx.setLineDash([4, 4]);
      peCtx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sh - 1);
      peCtx.strokeStyle = '#6c8cff';
      peCtx.lineDashOffset = 4;
      peCtx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sh - 1);
      peCtx.setLineDash([]);

      const hs = 9;
      const corners = [
        [sx, sy],
        [sx + sw, sy],
        [sx, sy + sh],
        [sx + sw, sy + sh],
      ];
      for (const [hx, hy] of corners) {
        peCtx.fillStyle = '#6c8cff';
        peCtx.strokeStyle = '#ffffff';
        peCtx.lineWidth = 1.5;
        peCtx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
        peCtx.strokeRect(hx - hs / 2, hy - hs / 2, hs, hs);
      }
      peCtx.restore();
    }

    // Draw mirror symmetry axis guide(s) when Mirror X or Mirror Y is enabled
    if (peMirrorX.checked || peMirrorY.checked) {
      const b =
        peHoverX >= 0 && peHoverY >= 0
          ? getMirrorBounds(peHoverX, peHoverY)
          : peMirrorScope.value === 'sheet' && peRegions.length > 0
            ? peRegions[0]
            : { x: 0, y: 0, w: peWidth, h: peHeight };
      peCtx.save();
      peCtx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
      peCtx.lineWidth = 1.5;
      peCtx.setLineDash([4, 4]);
      if (peMirrorX.checked) {
        const midX = (b.x + b.w / 2) * scale;
        peCtx.beginPath();
        peCtx.moveTo(midX, b.y * scale);
        peCtx.lineTo(midX, (b.y + b.h) * scale);
        peCtx.stroke();
      }
      if (peMirrorY.checked) {
        const midY = (b.y + b.h / 2) * scale;
        peCtx.beginPath();
        peCtx.moveTo(b.x * scale, midY);
        peCtx.lineTo((b.x + b.w) * scale, midY);
        peCtx.stroke();
      }
      peCtx.restore();
    }

    // Hover highlight (when not in select tool)
    if (peTool !== 'select' && peTool !== 'sheet' && peHoverX >= 0 && peHoverX < peWidth && peHoverY >= 0 && peHoverY < peHeight) {
      peCtx.save();
      const mPts = getMirroredPoints(peHoverX, peHoverY);
      mPts.forEach(([hx, hy], idx) => {
        peCtx.strokeStyle = idx === 0 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(56, 189, 248, 0.85)';
        peCtx.lineWidth = 1.5;
        peCtx.strokeRect(hx * scale + 0.75, hy * scale + 0.75, scale - 1.5, scale - 1.5);
      });
      peCtx.restore();
    }

    renderPerSheetEdgeButtons(scale);
  }

  // Render one "+" button on every free edge of each individual sheet region
  function isRegionEdgeOccupied(reg, dir) {
    for (const other of peRegions) {
      if (other === reg) continue;
      if (dir === 'left') {
        const touchesX = Math.abs(other.x + other.w - reg.x) <= 1;
        const overlapsY = other.y < reg.y + reg.h && other.y + other.h > reg.y;
        if (touchesX && overlapsY) return true;
      } else if (dir === 'right') {
        const touchesX = Math.abs(other.x - (reg.x + reg.w)) <= 1;
        const overlapsY = other.y < reg.y + reg.h && other.y + other.h > reg.y;
        if (touchesX && overlapsY) return true;
      } else if (dir === 'top') {
        const touchesY = Math.abs(other.y + other.h - reg.y) <= 1;
        const overlapsX = other.x < reg.x + reg.w && other.x + other.w > reg.x;
        if (touchesY && overlapsX) return true;
      } else if (dir === 'bottom') {
        const touchesY = Math.abs(other.y - (reg.y + reg.h)) <= 1;
        const overlapsX = other.x < reg.x + reg.w && other.x + other.w > reg.x;
        if (touchesY && overlapsX) return true;
      }
    }
    return false;
  }

  let pendingEdgeDir = null;
  let pendingEdgeRegion = null;

  function openAttachPickerForRegion(reg, dir) {
    if (!peInitialized) return;
    saveActiveSheetState();
    pendingEdgeDir = dir;
    pendingEdgeRegion = { ...reg };
    const dirLabel = dir.charAt(0).toUpperCase() + dir.slice(1);
    attachPickerTitle.textContent = `Attach Sheet (${dirLabel})`;

    attachPickerList.innerHTML = '';
    for (const sheet of peSheets) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'attach-picker-item';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = sheet.linkGroupId ? `🔗 ${sheet.name}` : sheet.name;
      const dimSpan = document.createElement('span');
      dimSpan.textContent = `${sheet.width} × ${sheet.height} px`;
      item.appendChild(nameSpan);
      item.appendChild(dimSpan);

      item.addEventListener('click', () => {
        const c = document.createElement('canvas');
        c.width = sheet.width;
        c.height = sheet.height;
        const ctx = c.getContext('2d');
        const imgData = ctx.createImageData(sheet.width, sheet.height);
        imgData.data.set(sheet.data);
        ctx.putImageData(imgData, 0, 0);
        const targetDir = pendingEdgeDir;
        const targetReg = pendingEdgeRegion;
        pendingEdgeDir = null;
        pendingEdgeRegion = null;
        attachPickerDialog.close('attached');
        stitchCanvasOntoActive(c, targetDir, sheet.id, targetReg);
        showToast(`Attached "${sheet.name}" to ${targetDir} edge`);
      });
      attachPickerList.appendChild(item);
    }

    attachPickerDialog.showModal();
  }

  function renderPerSheetEdgeButtons(scale) {
    if (!peEdgeButtons) return;
    peEdgeButtons.innerHTML = '';
    // Only show per-sheet "+" stitch buttons in the Stitch Workspace tab!
    if (activeMode !== 'stitch') return;
    const offset = 36;

    for (const reg of peRegions) {
      const edges = [
        { dir: 'top', x: (reg.x + reg.w / 2) * scale, y: reg.y * scale - offset },
        { dir: 'bottom', x: (reg.x + reg.w / 2) * scale, y: (reg.y + reg.h) * scale + offset },
        { dir: 'left', x: reg.x * scale - offset, y: (reg.y + reg.h / 2) * scale },
        { dir: 'right', x: (reg.x + reg.w) * scale + offset, y: (reg.y + reg.h / 2) * scale },
      ];

      for (const edge of edges) {
        if (isRegionEdgeOccupied(reg, edge.dir)) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'edge-plus';
        btn.textContent = '+';
        btn.title = `Attach a sheet to this region's ${edge.dir} edge`;
        btn.style.left = `${edge.x}px`;
        btn.style.top = `${edge.y}px`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openAttachPickerForRegion(reg, edge.dir);
        });
        peEdgeButtons.appendChild(btn);
      }
    }
  }

  function refreshPePalette() {
    if (!peImageData) return;
    const unique = new Set();
    const d = peImageData.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 0) unique.add(rgbToHex(d[i], d[i + 1], d[i + 2]));
    }
    pePalette.innerHTML = '';
    [...unique].slice(0, 48).forEach((hex) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'swatch';
      sw.style.backgroundColor = hex;
      sw.title = hex;
      sw.addEventListener('click', () => {
        setPeColor(hex);
        if (peTool === 'eraser' || peTool === 'eyedropper') setPeTool('pencil');
      });
      pePalette.appendChild(sw);
    });
  }

  // Mirroring helper: returns bounds { x, y, w, h } for either the specific sheet region containing (px, py)
  // or the entire workspace depending on peMirrorScope
  function getMirrorBounds(px, py) {
    if (peMirrorScope.value === 'sheet' && peRegions.length > 0) {
      const reg = peRegions.find(
        (r) => px >= r.x && px < r.x + r.w && py >= r.y && py < r.y + r.h
      );
      if (reg) return reg;
    }
    return { x: 0, y: 0, w: peWidth, h: peHeight };
  }

  function getMirroredPoints(x, y) {
    const pts = [[x, y]];
    const mxOn = peMirrorX.checked;
    const myOn = peMirrorY.checked;
    if (!mxOn && !myOn) return pts;

    const b = getMirrorBounds(x, y);
    const mx = b.x + (b.w - 1 - (x - b.x));
    const my = b.y + (b.h - 1 - (y - b.y));

    if (mxOn) pts.push([mx, y]);
    if (myOn) pts.push([x, my]);
    if (mxOn && myOn) pts.push([mx, my]);
    return pts;
  }

  function setPixel(x, y, r, g, b, a, blend = false) {
    if (x < 0 || x >= peWidth || y < 0 || y >= peHeight) return;
    const idx = (y * peWidth + x) * 4;
    if (!blend || a === 0 || a === 255) {
      peImageData.data[idx] = r;
      peImageData.data[idx + 1] = g;
      peImageData.data[idx + 2] = b;
      peImageData.data[idx + 3] = a;
      return;
    }
    // Porter-Duff source-over alpha blending for smooth color glazing
    const sa = a / 255;
    const da = peImageData.data[idx + 3] / 255;
    const outA = sa + da * (1 - sa);
    if (outA <= 0) {
      peImageData.data[idx + 3] = 0;
      return;
    }
    peImageData.data[idx] = Math.round((r * sa + peImageData.data[idx] * da * (1 - sa)) / outA);
    peImageData.data[idx + 1] = Math.round((g * sa + peImageData.data[idx + 1] * da * (1 - sa)) / outA);
    peImageData.data[idx + 2] = Math.round((b * sa + peImageData.data[idx + 2] * da * (1 - sa)) / outA);
    peImageData.data[idx + 3] = Math.round(outA * 255);
  }

  function paintLine(x0, y0, x1, y1, r, g, b, a, blend = false) {
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;

    while (true) {
      for (const [px, py] of getMirroredPoints(x0, y0)) {
        const key = `${px},${py}`;
        if (!blend || !peStrokePainted.has(key)) {
          setPixel(px, py, r, g, b, a, blend);
          if (blend) peStrokePainted.add(key);
        }
      }
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
  }

  function floodFill(startX, startY, fillRgb, globalMode = false) {
    if (startX < 0 || startX >= peWidth || startY < 0 || startY >= peHeight) return;
    const d = peImageData.data;
    const startIdx = (startY * peWidth + startX) * 4;
    const tr = d[startIdx], tg = d[startIdx + 1], tb = d[startIdx + 2], ta = d[startIdx + 3];
    if (tr === fillRgb[0] && tg === fillRgb[1] && tb === fillRgb[2] && ta === 255) return;

    if (globalMode) {
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] === tr && d[i + 1] === tg && d[i + 2] === tb && d[i + 3] === ta) {
          d[i] = fillRgb[0];
          d[i + 1] = fillRgb[1];
          d[i + 2] = fillRgb[2];
          d[i + 3] = 255;
        }
      }
      return;
    }

    const visited = new Uint8Array(peWidth * peHeight);
    const stack = [[startX, startY]];
    while (stack.length) {
      const [x, y] = stack.pop();
      const pos = y * peWidth + x;
      if (visited[pos]) continue;
      const idx = pos * 4;
      if (d[idx] !== tr || d[idx + 1] !== tg || d[idx + 2] !== tb || d[idx + 3] !== ta) continue;
      visited[pos] = 1;
      d[idx] = fillRgb[0];
      d[idx + 1] = fillRgb[1];
      d[idx + 2] = fillRgb[2];
      d[idx + 3] = 255;
      if (x > 0) stack.push([x - 1, y]);
      if (x < peWidth - 1) stack.push([x + 1, y]);
      if (y > 0) stack.push([x, y - 1]);
      if (y < peHeight - 1) stack.push([x, y + 1]);
    }
  }

  function getPeCoords(e) {
    const rect = peCanvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * peWidth);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * peHeight);
    return {
      x: Math.max(0, Math.min(peWidth - 1, x)),
      y: Math.max(0, Math.min(peHeight - 1, y)),
    };
  }

  function applyPeAction(x, y, isStart) {
    const isErase = peActiveButton === 2 || peTool === 'eraser';
    if (!isErase && peTool === 'eyedropper') {
      const idx = (y * peWidth + x) * 4;
      if (peImageData.data[idx + 3] > 0) {
        const hex = rgbToHex(peImageData.data[idx], peImageData.data[idx + 1], peImageData.data[idx + 2]);
        setPeColor(hex);
        setPeTool('pencil');
        showToast(`Picked ${hex}`);
      }
      return;
    }

    if (!isErase && peTool === 'fill') {
      if (isStart) {
        const rgb = hexToRgb(peColorPicker.value);
        const isGlobal = peFillGlobal.checked;
        if (isGlobal) {
          floodFill(x, y, rgb, true);
        } else {
          for (const [fx, fy] of getMirroredPoints(x, y)) {
            floodFill(fx, fy, rgb, false);
          }
        }
        peBufCtx.putImageData(peImageData, 0, 0);
        renderPixelEditor();
        refreshPePalette();
      }
      return;
    }

    const [r, g, b] = isErase ? [0, 0, 0] : hexToRgb(peColorPicker.value);
    const brushAlpha = Math.round(((parseInt(peBrushOpacity.value, 10) || 100) / 100) * 255);
    const a = isErase ? 0 : brushAlpha;
    const blend = !isErase && brushAlpha < 255;
    if (isStart) peStrokePainted.clear();
    if (isStart || peLastX < 0) {
      paintLine(x, y, x, y, r, g, b, a, blend);
    } else {
      paintLine(peLastX, peLastY, x, y, r, g, b, a, blend);
    }
    peLastX = x;
    peLastY = y;
    peBufCtx.putImageData(peImageData, 0, 0);
    renderPixelEditor();
  }

  // Pixel Editor & Stitch Workspace tab listeners
  tabConverter.addEventListener('click', () => switchTab('converter'));
  tabEditor.addEventListener('click', () => switchTab('editor'));
  tabStitch.addEventListener('click', () => switchTab('stitch'));

  sendToEditorBtn.addEventListener('click', () => {
    if (!sourceImage) return;
    switchTab('editor');
    const copy = document.createElement('canvas');
    copy.width = trueResultCanvas.width;
    copy.height = trueResultCanvas.height;
    copy.getContext('2d').drawImage(trueResultCanvas, 0, 0);
    openStitchDialog(copy, sourceFileName);
  });

  // New blank sheet dialog
  peNewSheetBtn.addEventListener('click', () => {
    newSheetDialog.showModal();
  });

  newSheetDialog.addEventListener('close', () => {
    if (newSheetDialog.returnValue !== 'create') return;
    const w = Math.max(2, Math.min(256, parseInt(newSheetW.value, 10) || 16));
    const h = Math.max(2, Math.min(256, parseInt(newSheetH.value, 10) || 16));
    createBlankSheet(w, h, `Blank ${w}×${h}`);
    showToast(`Created ${w}×${h} blank sheet`);
  });

  // Upload 1 image -> Stitch / New Sheet dialog; Upload multiple images -> batch create multiple sheets
  peUploadInput.addEventListener('change', (e) => {
    const files = [...e.target.files].filter((f) => f.type.startsWith('image/'));
    peUploadInput.value = '';
    if (files.length === 0) return;

    if (files.length === 1) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          c.getContext('2d').drawImage(img, 0, 0);
          const name = file.name.replace(/\.[^/.]+$/, '');
          openStitchDialog(c, name);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      return;
    }

    // Multiple files: load all and create a sheet for each
    let loaded = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          c.getContext('2d').drawImage(img, 0, 0);
          const name = file.name.replace(/\.[^/.]+$/, '');
          createSheetFromCanvas(c, name);
          loaded++;
          if (loaded === files.length) {
            showToast(`Added ${loaded} sheets!`);
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  });

  stitchDialog.addEventListener('close', () => {
    const choice = stitchDialog.returnValue;
    if (!pendingStitchSource || !choice || choice === 'cancel') {
      pendingStitchSource = null;
      return;
    }
    const { canvas, name, sourceSheetId } = pendingStitchSource;
    pendingStitchSource = null;

    if (choice === 'new') {
      createSheetFromCanvas(canvas, name);
      showToast(`Added new sheet "${name}"`);
    } else if (choice === 'replace') {
      peWidth = canvas.width;
      peHeight = canvas.height;
      peRegions = [{ x: 0, y: 0, w: peWidth, h: peHeight, sourceSheetId }];
      peBuffer.width = peWidth;
      peBuffer.height = peHeight;
      peBufCtx.clearRect(0, 0, peWidth, peHeight);
      peBufCtx.drawImage(canvas, 0, 0);
      peImageData = peBufCtx.getImageData(0, 0, peWidth, peHeight);
      pushPeHistory();
      renderPixelEditor();
      refreshPePalette();
      renderSheetList();
      showToast(`Replaced current sheet with "${name}"`);
    } else {
      stitchCanvasOntoActive(canvas, choice, sourceSheetId);
      showToast(`Stitched "${name}" to ${choice} (${peWidth}×${peHeight})`);
    }
  });

  // Expand blank space buttons
  peExpandBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const amt = Math.max(1, Math.min(256, parseInt(peExpandAmount.value, 10) || 16));
      expandActiveBlank(btn.dataset.dir, amt);
    });
  });

  attachPickerDialog.addEventListener('close', () => {
    if (attachPickerDialog.returnValue === 'blank' && pendingEdgeDir) {
      const amt = Math.max(1, Math.min(256, parseInt(peExpandAmount.value, 10) || 16));
      expandActiveBlank(pendingEdgeDir, amt, pendingEdgeRegion);
    }
    pendingEdgeDir = null;
    pendingEdgeRegion = null;
  });

  peViewport.addEventListener('contextmenu', (e) => e.preventDefault());

  // Left-click outside the sheet (on viewport background), Middle-click, or Space+Drag to pan
  peViewport.addEventListener('pointerdown', (e) => {
    if (!peImageData) return;
    const clickedOutsideSheet = e.target !== peCanvas && !e.target.closest('button');
    if ((e.button === 0 && clickedOutsideSheet) || e.button === 1 || peSpaceDown) {
      e.preventDefault();
      peIsPanning = true;
      pePanStartX = e.clientX;
      pePanStartY = e.clientY;
      pePanOriginX = pePanX;
      pePanOriginY = pePanY;
      peViewport.style.cursor = 'grabbing';
      peViewport.setPointerCapture(e.pointerId);
    }
  });

  peViewport.addEventListener('pointermove', (e) => {
    if (!peIsPanning) return;
    pePanX = pePanOriginX + (e.clientX - pePanStartX);
    pePanY = pePanOriginY + (e.clientY - pePanStartY);
    applyPePan();
  });

  peViewport.addEventListener('pointerup', () => {
    if (!peIsPanning) return;
    peIsPanning = false;
    peViewport.style.cursor = '';
  });

  peCanvas.addEventListener('pointerdown', (e) => {
    if (!peImageData) return;
    // Middle-click and Space+Drag are handled by peViewport for panning
    if (e.button === 1 || peSpaceDown) return;

    const rect = peCanvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * peCanvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * peCanvas.height;
    const { x, y } = getPeCoords(e);

    if (peTool === 'sheet' && e.button === 0) {
      const idx = peRegions.findIndex(
        (r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h
      );
      peSelectedRegionIdx = idx;
      updateRegionActionsUI();
      renderPixelEditor();
      return;
    }

    if (peTool === 'select' && e.button === 0) {
      const hit = hitTestPeSel(cx, cy);
      peSelDragMode = hit;
      peSelStartX = x;
      peSelStartY = y;

      if (hit === 'draw') {
        commitSelection(true);
        peSel = { x, y, w: 1, h: 1, floatCanvas: null };
        peSelStartRect = { ...peSel };
      } else {
        liftSelection();
        peSelStartRect = { x: peSel.x, y: peSel.y, w: peSel.w, h: peSel.h };
      }
      peCanvas.setPointerCapture(e.pointerId);
      updateSelActionsUI();
      renderPixelEditor();
      return;
    }

    if (isShapeTool(peTool) && e.button === 0) {
      peShapeDrag = { tool: peTool, x0: x, y0: y, x1: x, y1: y, shift: e.shiftKey };
      peCanvas.setPointerCapture(e.pointerId);
      renderPixelEditor();
      return;
    }

    peIsDrawing = true;
    peActiveButton = e.button;
    peLastX = x;
    peLastY = y;
    peCanvas.setPointerCapture(e.pointerId);
    applyPeAction(x, y, true);
  });

  peCanvas.addEventListener('pointermove', (e) => {
    if (!peImageData || peIsPanning) return;
    const rect = peCanvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * peCanvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * peCanvas.height;
    const { x, y } = getPeCoords(e);
    peHoverX = x;
    peHoverY = y;
    peCursorBadge.textContent = `x: ${x}, y: ${y}`;

    if (peTool === 'select') {
      if (!peSelDragMode) {
        const hit = hitTestPeSel(cx, cy);
        if (hit === 'nw' || hit === 'se') peCanvas.style.cursor = 'nwse-resize';
        else if (hit === 'ne' || hit === 'sw') peCanvas.style.cursor = 'nesw-resize';
        else if (hit === 'move') peCanvas.style.cursor = 'move';
        else peCanvas.style.cursor = 'crosshair';
        return;
      }

      if (peSelDragMode === 'draw') {
        const x1 = Math.min(peSelStartX, x);
        const y1 = Math.min(peSelStartY, y);
        peSel.x = x1;
        peSel.y = y1;
        peSel.w = Math.abs(x - peSelStartX) + 1;
        peSel.h = Math.abs(y - peSelStartY) + 1;
      } else if (peSelDragMode === 'move') {
        const dx = x - peSelStartX;
        const dy = y - peSelStartY;
        peSel.x = peSelStartRect.x + dx;
        peSel.y = peSelStartRect.y + dy;
      } else {
        // Warp / resize from corner handles
        let left = peSelStartRect.x;
        let top = peSelStartRect.y;
        let right = peSelStartRect.x + peSelStartRect.w;
        let bottom = peSelStartRect.y + peSelStartRect.h;

        if (peSelDragMode === 'nw' || peSelDragMode === 'sw') {
          left = Math.min(right - 1, x);
        }
        if (peSelDragMode === 'ne' || peSelDragMode === 'se') {
          right = Math.max(left + 1, x + 1);
        }
        if (peSelDragMode === 'nw' || peSelDragMode === 'ne') {
          top = Math.min(bottom - 1, y);
        }
        if (peSelDragMode === 'sw' || peSelDragMode === 'se') {
          bottom = Math.max(top + 1, y + 1);
        }
        peSel.x = left;
        peSel.y = top;
        peSel.w = right - left;
        peSel.h = bottom - top;
      }
      renderPixelEditor();
      return;
    }

    if (peShapeDrag) {
      peShapeDrag.x1 = x;
      peShapeDrag.y1 = y;
      peShapeDrag.shift = e.shiftKey;
      renderPixelEditor();
      return;
    }

    peCanvas.style.cursor = 'crosshair';
    if (peIsDrawing) {
      applyPeAction(x, y, false);
    } else {
      renderPixelEditor();
    }
  });

  peCanvas.addEventListener('pointerup', () => {
    if (peIsPanning) {
      peIsPanning = false;
      peCanvas.style.cursor = peSpaceDown ? 'grab' : 'crosshair';
      return;
    }
    if (peShapeDrag) {
      const pts = getShapePixels(
        peShapeDrag.tool,
        peShapeDrag.x0,
        peShapeDrag.y0,
        peShapeDrag.x1,
        peShapeDrag.y1,
        peShapeDrag.shift,
        peShapeFilled.checked
      );
      const [r, g, b] = hexToRgb(peColorPicker.value);
      const brushAlpha = Math.round(((parseInt(peBrushOpacity.value, 10) || 100) / 100) * 255);
      const blend = brushAlpha < 255;
      for (const [px, py] of pts) {
        for (const [mx, my] of getMirroredPoints(px, py)) {
          setPixel(mx, my, r, g, b, brushAlpha, blend);
        }
      }
      peShapeDrag = null;
      peBufCtx.putImageData(peImageData, 0, 0);
      pushPeHistory();
      renderPixelEditor();
      refreshPePalette();
      return;
    }
    if (peSelDragMode) {
      peSelDragMode = null;
      updateSelActionsUI();
      renderPixelEditor();
      return;
    }
    if (!peIsDrawing) return;
    peIsDrawing = false;
    peLastX = -1;
    peLastY = -1;
    if (peTool !== 'eyedropper') {
      pushPeHistory();
      refreshPePalette();
    }
  });

  // Sheet region action buttons
  peRegRotBtn.addEventListener('click', () => transformSelectedRegion('rotate'));
  peRegFlipHBtn.addEventListener('click', () => transformSelectedRegion('flipH'));
  peRegFlipVBtn.addEventListener('click', () => transformSelectedRegion('flipV'));
  peRegRemoveBtn.addEventListener('click', removeSelectedRegion);

  // Selection action buttons
  peSelCopyBtn.addEventListener('click', copySelection);
  peSelPasteBtn.addEventListener('click', pasteSelection);
  peSelFlipHBtn.addEventListener('click', () => transformSelection('flipH'));
  peSelFlipVBtn.addEventListener('click', () => transformSelection('flipV'));
  peSelRotateBtn.addEventListener('click', () => transformSelection('rotate'));
  peSelDeleteBtn.addEventListener('click', deleteSelection);

  peCanvas.addEventListener('pointerleave', () => {
    peHoverX = -1;
    peHoverY = -1;
    peCursorBadge.textContent = 'x: —, y: —';
    renderPixelEditor();
  });

  peToolBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPeTool(btn.dataset.tool));
  });

  peColorPicker.addEventListener('input', () => {
    peColorHex.textContent = peColorPicker.value.toUpperCase();
  });

  peBrushOpacity.addEventListener('input', () => {
    peBrushOpacityVal.textContent = `${peBrushOpacity.value}%`;
  });

  // Layer controls
  peAddLayerBtn.addEventListener('click', () => {
    if (!peInitialized) return;
    commitSelection(true);
    syncActiveLayerFromBuffer();
    const id = `layer-${Date.now()}-${peLayerCounter++}`;
    peLayers.push({
      id,
      name: `Layer ${peLayers.length + 1}`,
      visible: true,
      opacity: 1,
      data: new Uint8ClampedArray(peWidth * peHeight * 4),
    });
    activateLayer(id);
    saveActiveSheetState();
    showToast(`Added Layer ${peLayers.length}`);
  });

  peMergeLayerBtn.addEventListener('click', () => {
    if (!peInitialized || peLayers.length <= 1) return;
    commitSelection(true);
    syncActiveLayerFromBuffer();
    const idx = peLayers.findIndex((l) => l.id === peActiveLayerId);
    if (idx <= 0) {
      showToast('Select a layer above the bottom layer to merge down.');
      return;
    }
    const lower = peLayers[idx - 1];
    const upper = peLayers[idx];
    const mergedCanvas = buildCompositeCanvas([lower, upper], peWidth, peHeight);
    const mergedData = mergedCanvas.getContext('2d').getImageData(0, 0, peWidth, peHeight).data;
    lower.data = new Uint8ClampedArray(mergedData);
    lower.opacity = 1;
    lower.visible = true;
    peLayers.splice(idx, 1);
    activateLayer(lower.id);
    pushPeHistory();
    showToast(`Merged "${upper.name}" into "${lower.name}"`);
  });

  peLayerOpacity.addEventListener('input', () => {
    peLayerOpacityVal.textContent = `${peLayerOpacity.value}%`;
    const layer = peLayers.find((l) => l.id === peActiveLayerId);
    if (!layer) return;
    layer.opacity = (parseInt(peLayerOpacity.value, 10) || 0) / 100;
    saveActiveSheetState();
    renderPixelEditor();
    renderLayerList();
  });

  peGridToggle.addEventListener('change', renderPixelEditor);
  peMirrorX.addEventListener('change', renderPixelEditor);
  peMirrorY.addEventListener('change', renderPixelEditor);
  peMirrorScope.addEventListener('change', renderPixelEditor);
  peSheetTintToggle.addEventListener('change', renderPixelEditor);
  peSheetEdgesToggle.addEventListener('change', renderPixelEditor);
  peZoomInBtn.addEventListener('click', () => stepPeZoom(1));
  peZoomOutBtn.addEventListener('click', () => stepPeZoom(-1));
  peZoomFitBtn.addEventListener('click', () => setPeZoom(null));

  peViewport.addEventListener('wheel', (e) => {
    if (!peInitialized) return;
    e.preventDefault();
    stepPeZoom(e.deltaY < 0 ? 1 : -1);
  }, { passive: false });

  peUndoBtn.addEventListener('click', peUndo);
  peRedoBtn.addEventListener('click', peRedo);

  peClearBtn.addEventListener('click', () => {
    if (!peImageData) return;
    peImageData.data.fill(0);
    peBufCtx.putImageData(peImageData, 0, 0);
    pushPeHistory();
    renderPixelEditor();
    refreshPePalette();
    showToast('Cleared canvas');
  });

  document.querySelectorAll('.pe-bg-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.pe-bg-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      peViewport.classList.remove('checkerboard', 'bg-dark-mode', 'bg-light-mode', 'bg-magenta-mode');
      const bg = dot.dataset.bg;
      if (bg === 'checkerboard') peViewport.classList.add('checkerboard');
      else if (bg === 'dark') peViewport.classList.add('bg-dark-mode');
      else if (bg === 'light') peViewport.classList.add('bg-light-mode');
      else if (bg === 'magenta') peViewport.classList.add('bg-magenta-mode');
    });
  });

  // Pixel Editor Export (flattened visible layers)
  peExportTrueBtn.addEventListener('click', () => {
    if (!peInitialized) return;
    commitSelection(false);
    updatePeComposite();
    downloadCanvas(peCompositeCanvas, `${sourceFileName}-edited-${peWidth}x${peHeight}.png`);
    showToast(`Downloaded edited ${peWidth}×${peHeight} PNG`);
  });

  peExportUpscaledBtn.addEventListener('click', () => {
    if (!peInitialized) return;
    commitSelection(false);
    updatePeComposite();
    const factor = parseInt(peUpscaleFactor.value, 10);
    const up = document.createElement('canvas');
    up.width = peWidth * factor;
    up.height = peHeight * factor;
    const ctx = up.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(peCompositeCanvas, 0, 0, up.width, up.height);
    downloadCanvas(up, `${sourceFileName}-edited-${peWidth}x${peHeight}-${factor}x.png`);
    showToast(`Downloaded ${up.width}×${up.height} (${factor}×) PNG`);
  });

  peCopyBtn.addEventListener('click', async () => {
    if (!peInitialized) return;
    commitSelection(false);
    updatePeComposite();
    try {
      const blob = await new Promise((resolve) => peCompositeCanvas.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('Copied edited 1:1 PNG to clipboard!');
    } catch {
      showToast('Clipboard copy not supported in this browser.');
    }
  });

  // Keyboard shortcuts for Pixel Editor & Stitch Workspace
  window.addEventListener('keydown', (e) => {
    if (activeMode !== 'editor' && activeMode !== 'stitch') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;

    const k = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'z') {
      e.preventDefault();
      if (e.shiftKey) peRedo();
      else peUndo();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && k === 'y') {
      e.preventDefault();
      peRedo();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && k === 'c' && peSel) {
      e.preventDefault();
      copySelection();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && k === 'x' && peSel) {
      e.preventDefault();
      cutSelection();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && k === 'v' && peClipboardCanvas) {
      e.preventDefault();
      pasteSelection();
      return;
    }
    if ((e.key === 'Backspace' || e.key === 'Delete') && peSel) {
      e.preventDefault();
      deleteSelection();
      return;
    }
    if ((e.key === 'Enter' || e.key === 'Escape') && peSel) {
      e.preventDefault();
      commitSelection(true);
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      peSpaceDown = true;
      if (!peIsPanning) peCanvas.style.cursor = 'grab';
      return;
    }
    if (k === '=' || k === '+') { e.preventDefault(); stepPeZoom(1); return; }
    if (k === '-') { e.preventDefault(); stepPeZoom(-1); return; }
    if (k === '0') { e.preventDefault(); setPeZoom(null); return; }

    if (k === 'b') setPeTool('pencil');
    else if (k === 'e') setPeTool('eraser');
    else if (k === 'g') setPeTool('fill');
    else if (k === 'i') setPeTool('eyedropper');
    else if (k === 'l') setPeTool('line');
    else if (k === 'r') setPeTool('rect');
    else if (k === 'o') setPeTool('ellipse');
    else if (k === 'm') setPeTool('select');
    else if (k === 's') setPeTool('sheet');
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === ' ') {
      peSpaceDown = false;
      if (!peIsPanning) peCanvas.style.cursor = 'crosshair';
    }
  });

  // =========================================================
  // .PSNAP PROJECT SAVE / LOAD
  // =========================================================
  function rgbaToDataUrl(data, w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    imgData.data.set(data);
    ctx.putImageData(imgData, 0, 0);
    return c.toDataURL('image/png');
  }

  function dataUrlToImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  function savePsnapProject() {
    commitSelection(false);
    saveActiveSheetState();

    let sourceDataUrl = null;
    if (sourceImage) {
      const c = document.createElement('canvas');
      c.width = sourceImage.width;
      c.height = sourceImage.height;
      c.getContext('2d').drawImage(sourceImage, 0, 0);
      sourceDataUrl = c.toDataURL('image/png');
    }

    const project = {
      format: 'psnap',
      version: 1,
      savedAt: new Date().toISOString(),
      activeMode,
      converter: {
        sourceFileName,
        sourceDataUrl,
        targetWidth: parseInt(targetWidthInput.value, 10) || 16,
        targetHeight: parseInt(targetHeightInput.value, 10) || 16,
        aspectLocked,
        samplingMethod: samplingMethod.value,
        offsetX: parseFloat(offsetXInput.value) || 0,
        offsetY: parseFloat(offsetYInput.value) || 0,
        cropMargin: parseFloat(cropMarginInput.value) || 0,
        cropRect: { ...cropRect },
        quantize: quantizeToggle.checked,
        maxColors: parseInt(maxColorsInput.value, 10) || 16,
        removeBg: removeBgToggle.checked,
        bgColor: bgColorPicker.value,
        bgTolerance: parseInt(bgToleranceInput.value, 10) || 28,
        bgContiguous: bgContiguous.checked,
      },
      editor: {
        activeSheetId: peLastIndividualSheetId || peActiveSheetId,
        stitchSheet: peStitchSheet
          ? {
              width: peStitchSheet.width,
              height: peStitchSheet.height,
              regions: (peStitchSheet.regions || []).map((r) => ({ ...r })),
              dataUrl: rgbaToDataUrl(peStitchSheet.data, peStitchSheet.width, peStitchSheet.height),
            }
          : null,
        sheets: peSheets.map((s) => ({
          id: s.id,
          name: s.name,
          linkGroupId: s.linkGroupId || null,
          width: s.width,
          height: s.height,
          regions: (s.regions || []).map((r) => ({ ...r })),
          dataUrl: rgbaToDataUrl(s.data, s.width, s.height),
          activeLayerId: s.activeLayerId || null,
          layers: (s.layers || []).map((l) => ({
            id: l.id,
            name: l.name,
            visible: l.visible,
            opacity: l.opacity,
            dataUrl: rgbaToDataUrl(l.data, s.width, s.height),
          })),
        })),
      },
    };

    const rawName = (projectNameInput.value || sourceFileName || 'project').trim();
    const safeName = rawName.replace(/[^a-z0-9-_]+/gi, '-') || 'project';
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${safeName}.psnap`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Saved ${link.download}`);
  }

  async function loadPsnapFile(file) {
    try {
      const text = await file.text();
      const project = JSON.parse(text);
      if (!project || project.format !== 'psnap') {
        showToast('Invalid .psnap project file.');
        return;
      }
      projectNameInput.value = file.name.replace(/\.psnap$/i, '') || 'project';

      // Restore Converter state
      const conv = project.converter || {};
      if (conv.targetWidth && conv.targetHeight) {
        targetWidthInput.value = conv.targetWidth;
        targetHeightInput.value = conv.targetHeight;
      }
      aspectLocked = conv.aspectLocked !== undefined ? conv.aspectLocked : true;
      lockAspectBtn.classList.toggle('active', aspectLocked);
      if (conv.samplingMethod) samplingMethod.value = conv.samplingMethod;
      offsetXInput.value = conv.offsetX ?? 0;
      offsetYInput.value = conv.offsetY ?? 0;
      cropMarginInput.value = conv.cropMargin ?? 0;
      offsetXVal.textContent = `${offsetXInput.value}%`;
      offsetYVal.textContent = `${offsetYInput.value}%`;
      marginVal.textContent = `${cropMarginInput.value}%`;

      quantizeToggle.checked = !!conv.quantize;
      quantizeControls.classList.toggle('disabled', !quantizeToggle.checked);
      if (conv.maxColors) {
        maxColorsInput.value = conv.maxColors;
        maxColorsVal.textContent = conv.maxColors;
      }

      removeBgToggle.checked = !!conv.removeBg;
      bgControls.classList.toggle('disabled', !removeBgToggle.checked);
      if (conv.bgColor) {
        bgColorPicker.value = conv.bgColor;
        bgColorHex.textContent = conv.bgColor.toUpperCase();
      }
      if (conv.bgTolerance !== undefined) {
        bgToleranceInput.value = conv.bgTolerance;
        bgToleranceVal.textContent = conv.bgTolerance;
      }
      bgContiguous.checked = conv.bgContiguous !== undefined ? conv.bgContiguous : true;

      if (conv.sourceDataUrl) {
        const img = await dataUrlToImage(conv.sourceDataUrl);
        setSourceImage(img, conv.sourceFileName || 'pixel-art');
        if (conv.cropRect && conv.cropRect.w > 0 && conv.cropRect.h > 0) {
          cropRect = { ...conv.cropRect };
        }
        processAll();
      }

      // Restore Pixel Editor sheets
      const ed = project.editor || {};
      if (Array.isArray(ed.sheets) && ed.sheets.length > 0) {
        peSheets = [];
        peActiveSheetId = null;
        peSel = null;
        peSelectedRegionIdx = -1;
        for (const s of ed.sheets) {
          const img = await dataUrlToImage(s.dataUrl);
          const c = document.createElement('canvas');
          c.width = s.width;
          c.height = s.height;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, s.width, s.height);
          const regs =
            Array.isArray(s.regions) && s.regions.length > 0
              ? s.regions.map((r) => ({ ...r }))
              : [{ x: 0, y: 0, w: s.width, h: s.height }];
          const loadedLayers = [];
          if (Array.isArray(s.layers) && s.layers.length > 0) {
            for (const l of s.layers) {
              const lImg = await dataUrlToImage(l.dataUrl);
              const lc = document.createElement('canvas');
              lc.width = s.width;
              lc.height = s.height;
              const lCtx = lc.getContext('2d', { willReadFrequently: true });
              lCtx.drawImage(lImg, 0, 0);
              loadedLayers.push({
                id: l.id,
                name: l.name,
                visible: l.visible !== false,
                opacity: typeof l.opacity === 'number' ? l.opacity : 1,
                data: new Uint8ClampedArray(lCtx.getImageData(0, 0, s.width, s.height).data),
              });
            }
          }
          peSheets.push({
            id: s.id,
            name: s.name,
            linkGroupId: s.linkGroupId || null,
            width: s.width,
            height: s.height,
            data: new Uint8ClampedArray(imgData.data),
            layers: loadedLayers.length > 0 ? loadedLayers : null,
            activeLayerId: s.activeLayerId || null,
            regions: regs,
            history: [{ width: s.width, height: s.height, data: new Uint8ClampedArray(imgData.data), regions: regs }],
            historyIdx: 0,
          });
        }
        const targetId = peSheets.some((s) => s.id === ed.activeSheetId) ? ed.activeSheetId : peSheets[0].id;
        peLastIndividualSheetId = targetId;

        if (ed.stitchSheet && ed.stitchSheet.dataUrl) {
          const sImg = await dataUrlToImage(ed.stitchSheet.dataUrl);
          const sc = document.createElement('canvas');
          sc.width = ed.stitchSheet.width;
          sc.height = ed.stitchSheet.height;
          const sCtx = sc.getContext('2d', { willReadFrequently: true });
          sCtx.drawImage(sImg, 0, 0);
          const sData = new Uint8ClampedArray(sCtx.getImageData(0, 0, sc.width, sc.height).data);
          const sRegs = (ed.stitchSheet.regions || []).map((r) => ({ ...r }));
          const lid = `layer-stitch-${Date.now()}`;
          peStitchSheet = {
            id: '__stitch__',
            name: 'Stitch Workspace',
            linkGroupId: null,
            width: sc.width,
            height: sc.height,
            data: sData,
            layers: [{ id: lid, name: 'Stitch Canvas', visible: true, opacity: 1, data: new Uint8ClampedArray(sData) }],
            activeLayerId: lid,
            regions: sRegs,
            history: [{ width: sc.width, height: sc.height, data: new Uint8ClampedArray(sData), regions: sRegs }],
            historyIdx: 0,
          };
        } else {
          peStitchSheet = null;
        }

        activateSheet(targetId);
      }

      if (project.activeMode === 'editor' || project.activeMode === 'converter' || project.activeMode === 'stitch') {
        switchTab(project.activeMode);
      }
      showToast(`Loaded ${file.name}`);
    } catch (err) {
      console.error(err);
      showToast('Failed to load .psnap file.');
    }
  }

  saveProjectBtn.addEventListener('click', savePsnapProject);
  loadProjectInput.addEventListener('change', (e) => {
    if (e.target.files[0]) loadPsnapFile(e.target.files[0]);
    loadProjectInput.value = '';
  });
})();
