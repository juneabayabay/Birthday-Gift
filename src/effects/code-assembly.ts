import type { SiteConfig } from "../config/site.config";

type Cell = {
  glyph: string;
  alpha: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  row: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const span = edge1 - edge0;
  if (span <= 0) {
    return value >= edge1 ? 1 : 0;
  }
  const t = clamp((value - edge0) / span, 0, 1);
  return t * t * (3 - 2 * t);
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
): void {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  const x = (width - drawnWidth) / 2;
  const y = (height - drawnHeight) / 2;
  ctx.drawImage(image, x, y, drawnWidth, drawnHeight);
}

function sampleCells(
  image: HTMLImageElement,
  config: SiteConfig,
  width: number,
  height: number,
): Cell[] {
  const { assembly } = config;
  const cols = Math.max(1, assembly.columnCount);
  const rows = Math.max(1, assembly.rowCount);
  const glyphs = assembly.glyphSet;
  if (glyphs.length === 0 || image.naturalWidth === 0) {
    return [];
  }

  const sample = document.createElement("canvas");
  sample.width = cols;
  sample.height = rows;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  if (!sampleCtx) {
    return [];
  }

  try {
    drawCover(sampleCtx, image, cols, rows);
  } catch {
    return [];
  }

  let pixels: Uint8ClampedArray;
  try {
    pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
  } catch {
    return [];
  }

  const cellWidth = width / cols;
  const cellHeight = height / rows;
  const cells: Cell[] = [];
  const luminanceFloor = 1 - assembly.minLuminance;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const index = (row * cols + col) * 4;
      const luminance =
        (pixels[index] * 0.2126 + pixels[index + 1] * 0.7152 + pixels[index + 2] * 0.0722) / 255;
      if (luminance < assembly.minLuminance || luminanceFloor <= 0) {
        continue;
      }
      const alpha = (luminance - assembly.minLuminance) / luminanceFloor;
      const glyphIndex =
        (col * 17 + row * 31 + Math.floor(luminance * glyphs.length)) % glyphs.length;
      const tx = (col + 0.5) * cellWidth;
      const ty = (row + 0.5) * cellHeight;
      const jitterSpan = assembly.scatterPx * 2;
      const jitter = jitterSpan === 0 ? 0 : ((col * 13 + row * 29) % jitterSpan) - assembly.scatterPx;
      cells.push({
        glyph: glyphs[glyphIndex] ?? glyphs[0],
        alpha,
        tx,
        ty,
        sx: tx + jitter,
        sy: ty - assembly.scatterPx,
        row,
      });
    }
  }

  return cells;
}

function sizeCanvas(canvas: HTMLCanvasElement, maxRatio: number): {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
} | null {
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
  canvas.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = Math.max(1, Math.round(rect.height * ratio));
  const ctx = canvas.getContext("2d");
  if (!ctx || rect.width === 0 || rect.height === 0) {
    return null;
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

export function assembleCodePhoto(input: {
  canvas: HTMLCanvasElement;
  photo: HTMLImageElement;
  config: SiteConfig;
}): Promise<void> {
  const { canvas, photo, config } = input;
  const sized = sizeCanvas(canvas, config.assembly.maxDevicePixelRatio);
  if (!sized) {
    photo.style.opacity = "1";
    return Promise.resolve();
  }

  const { ctx, width, height } = sized;
  const cells = sampleCells(photo, config, width, height);
  const { assembly, motion, theme } = config;
  const cols = Math.max(1, assembly.columnCount);
  const rows = Math.max(1, assembly.rowCount);
  const fontSize = Math.min(assembly.fontSizePx, width / cols, height / rows);
  const started = performance.now();
  const stagger = clamp(assembly.staggerPortion, 0, 0.9);

  return new Promise((resolve) => {
    const step = (now: number) => {
      const t = clamp((now - started) / motion.assembleMs, 0, 1);
      const reveal = smoothstep(assembly.photoRevealStart, 1, t);
      const glyphFade = 1 - smoothstep(assembly.glyphFadeStart, 1, t);
      photo.style.opacity = String(reveal);

      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px ${theme.fontMono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = assembly.glyphColor;

      for (const cell of cells) {
        const rowDelay = (cell.row / rows) * stagger;
        const local = clamp((t - rowDelay) / (1 - stagger), 0, 1);
        const eased = 1 - (1 - local) ** 3;
        const x = cell.sx + (cell.tx - cell.sx) * eased;
        const y = cell.sy + (cell.ty - cell.sy) * eased;
        ctx.globalAlpha = cell.alpha * eased * glyphFade;
        ctx.fillText(cell.glyph, x, y);
      }
      ctx.globalAlpha = 1;

      if (t < 1) {
        requestAnimationFrame(step);
        return;
      }

      photo.style.opacity = "1";
      canvas.style.opacity = "0";
      resolve();
    };

    requestAnimationFrame(step);
  });
}
