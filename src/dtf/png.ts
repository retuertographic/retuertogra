/**
 * Streaming PNG writer. A 57 × 300 cm sheet at 300 dpi has 238 megapixels, more
 * than many browsers allow in one canvas, so the image is produced in strips.
 */

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function chunk(type: string, data: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(data.length + 12);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  let crc = 0xffffffff;
  for (let i = 4; i < data.length + 8; i++) crc = CRC[(crc ^ out[i]) & 255] ^ (crc >>> 8);
  view.setUint32(data.length + 8, (crc ^ 0xffffffff) >>> 0);
  return out;
}

/** RGBA rows → PNG blob with its physical resolution. `strip` returns `rows` rows starting at `y`. */
export async function encodePng(
  width: number,
  height: number,
  dpi: number,
  strip: (y: number, rows: number) => Uint8ClampedArray,
  onProgress: (done: number) => void,
): Promise<Blob> {
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, 6, 0, 0, 0], 8); // 8 bits, RGBA
  const physical = new Uint8Array(9);
  const physicalView = new DataView(physical.buffer);
  const perMetre = Math.round(dpi / 0.0254);
  physicalView.setUint32(0, perMetre);
  physicalView.setUint32(4, perMetre);
  physical[8] = 1;

  const parts: Uint8Array<ArrayBuffer>[] = [
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("sRGB", new Uint8Array([0])),
    chunk("pHYs", physical),
  ];

  const deflate = new CompressionStream("deflate");
  const writer = deflate.writable.getWriter();
  const reader = deflate.readable.getReader();
  const reading = (async () => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      parts.push(chunk("IDAT", value));
    }
  })();

  const ROWS = 256;
  const stride = width * 4;
  for (let y = 0; y < height; y += ROWS) {
    const rows = Math.min(ROWS, height - y);
    const pixels = strip(y, rows);
    const raw = new Uint8Array((stride + 1) * rows);
    for (let r = 0; r < rows; r++) {
      const from = r * stride;
      const to = r * (stride + 1);
      raw[to] = 1; // "Sub" filter: each byte minus the same channel of the previous pixel
      for (let i = 0; i < stride; i++) raw[to + 1 + i] = pixels[from + i] - (i >= 4 ? pixels[from + i - 4] : 0);
    }
    await writer.write(raw);
    onProgress((y + rows) / height);
    await new Promise((resolve) => setTimeout(resolve));
  }
  await writer.close();
  await reading;
  parts.push(chunk("IEND", new Uint8Array()));
  return new Blob(parts, { type: "image/png" });
}
