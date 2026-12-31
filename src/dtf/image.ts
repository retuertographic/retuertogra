/** Preparation of each design: background removal and halftone. */

export type Knockout = "none" | "white" | "black";
export type Effects = { knockout: Knockout; halftone: boolean };

const LINES_PER_INCH = 35;
const ANGLE = (22.5 * Math.PI) / 180;
/** iPhone Safari rejects canvases above 16.7 megapixels. */
const MAX_PIXELS = 16_000_000;

export const hasEffects = (e: Effects) => e.knockout !== "none" || e.halftone;

export function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  return { canvas, ctx };
}

/** Draws the design at the given size (px) with its effects. `widthCm` sets the real size of the halftone dots. */
export function renderDesign(source: ImageBitmap, width: number, height: number, widthCm: number, effects: Effects): HTMLCanvasElement {
  const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (width * height)));
  const { canvas, ctx } = makeCanvas(width * scale, height * scale);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  if (!hasEffects(effects)) return canvas;

  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = image.data;
  const { knockout, halftone } = effects;
  const base = knockout === "white" ? 255 : 0;
  const cell = canvas.width / (widthCm / 2.54) / LINES_PER_INCH;
  const cos = (Math.cos(ANGLE) * 2 * Math.PI) / cell;
  const sin = (Math.sin(ANGLE) * 2 * Math.PI) / cell;

  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    if (d[i + 3] === 0) continue;
    let alpha = d[i + 3] / 255;
    if (knockout !== "none") {
      // How far the pixel is from the removed colour (0 = same colour, 1 = opposite).
      const far = Math.max(Math.abs(d[i] - base), Math.abs(d[i + 1] - base), Math.abs(d[i + 2] - base)) / 255;
      // Halftone keeps the whole gradient; without it only the background and its soft edge go.
      const keep = halftone ? far : Math.min(1, Math.max(0, (far - 0.06) / 0.2));
      if (keep > 0 && keep < 1) {
        for (let c = 0; c < 3; c++) d[i + c] = (d[i + c] - base * (1 - keep)) / keep;
      }
      alpha *= keep;
    }
    if (halftone) {
      const x = p % canvas.width;
      const y = (p - x) / canvas.width;
      const dot = (2 + Math.cos(x * cos + y * sin) + Math.cos(y * cos - x * sin)) / 4;
      alpha = alpha > 0.9 || (alpha > 0.03 && alpha > 1 - dot) ? 1 : 0;
    }
    d[i + 3] = alpha * 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export async function previewUrl(source: ImageBitmap, widthCm: number, effects: Effects): Promise<string> {
  const k = Math.min(1, 1400 / Math.max(source.width, source.height));
  // Halftone dots need enough pixels to be drawn, whatever the size of the original.
  const grow = effects.halftone ? 1400 / Math.max(source.width, source.height) : k;
  const canvas = renderDesign(source, source.width * grow, source.height * grow, widthCm, effects);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob ? URL.createObjectURL(blob) : "";
}

/** Sample artwork, drawn here so the demo can be tried without files. */
export async function sampleFiles(): Promise<File[]> {
  const toFile = async (name: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
    const { canvas, ctx } = makeCanvas(w, h);
    draw(ctx);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    return new File([blob!], name, { type: "image/png" });
  };
  const font = (size: number) => `800 ${size}px ${getComputedStyle(document.documentElement).getPropertyValue("--font-poppins") || "sans-serif"}, sans-serif`;
  return Promise.all([
    toFile("sol.png", 1500, 1500, (c) => {
      c.translate(750, 750);
      c.fillStyle = "#f59e0b";
      for (let i = 0; i < 16; i++) {
        c.rotate(Math.PI / 8);
        c.beginPath();
        c.moveTo(-85, -500);
        c.lineTo(0, -735);
        c.lineTo(85, -500);
        c.fill();
      }
      const g = c.createLinearGradient(0, -440, 0, 440);
      g.addColorStop(0, "#fbbf24");
      g.addColorStop(1, "#ea580c");
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, 440, 0, Math.PI * 2);
      c.fill();
    }),
    toFile("equipo.png", 2400, 1100, (c) => {
      c.textAlign = "center";
      c.fillStyle = "#1a1a1a";
      c.font = font(620);
      c.fillText("TEAM", 1200, 560, 2300);
      c.fillStyle = "#4a7322";
      c.font = font(480);
      c.fillText("SURF", 1200, 1020, 2300);
    }),
    toFile("olas.png", 1800, 1200, (c) => {
      ["#032e82", "#1d6fd1", "#5cc3e8"].forEach((color, n) => {
        c.strokeStyle = color;
        c.lineWidth = 150;
        c.lineCap = "round";
        c.beginPath();
        for (let x = 110; x <= 1690; x += 10) c.lineTo(x, 260 + n * 330 + Math.sin(x / 125) * 105);
        c.stroke();
      });
    }),
  ]);
}
