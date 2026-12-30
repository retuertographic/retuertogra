/**
 * Checks of the images that visitors choose. The name and the type given by the
 * browser are not trusted: the real format is read from the first bytes, and the
 * size in pixels from its header BEFORE decoding, so a small file that expands to
 * thousands of megapixels is refused without opening it.
 */

export type ImageKind = "png" | "jpeg" | "webp";
export const MAX_IMAGE_BYTES = 40 * 1024 * 1024;
export const MAX_IMAGE_PIXELS = 50_000_000;
const MAX_SIDE = 30_000;

type Header = { kind: ImageKind; width: number; height: number };

function readHeader(b: Uint8Array): Header | null {
  const view = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const ascii = (at: number, n: number) => String.fromCharCode(...b.subarray(at, at + n));
  if (b.length >= 24 && view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a && ascii(12, 4) === "IHDR") {
    return { kind: "png", width: view.getUint32(16), height: view.getUint32(20) };
  }
  if (b.length >= 30 && ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") {
    const type = ascii(12, 4);
    if (type === "VP8X") return { kind: "webp", width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
    if (type === "VP8 ") return { kind: "webp", width: view.getUint16(26, true) & 0x3fff, height: view.getUint16(28, true) & 0x3fff };
    if (type === "VP8L") {
      const bits = view.getUint32(21, true);
      return { kind: "webp", width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) };
    }
    return null;
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    let at = 2;
    while (at + 9 < b.length) {
      if (b[at] !== 0xff) return null;
      const marker = b[at + 1];
      if (marker === 0xff) {
        at++;
        continue;
      }
      // SOF0–SOF15 hold the size, except DHT (C4), JPG (C8) and DAC (CC).
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { kind: "jpeg", height: view.getUint16(at + 5), width: view.getUint16(at + 7) };
      const length = view.getUint16(at + 2);
      if (length < 2) return null;
      at += 2 + length;
    }
  }
  return null;
}

/** Decodes the image only if it really is one of the allowed formats and has a reasonable size. */
export async function openImage(file: Blob, allowed: readonly ImageKind[]): Promise<ImageBitmap> {
  if (file.size < 24 || file.size > MAX_IMAGE_BYTES) throw new Error("bytes");
  // Photos can carry profiles and previews before their size: 4 MB is more than enough.
  const header = readHeader(new Uint8Array(await file.slice(0, 4 * 1024 * 1024).arrayBuffer()));
  if (!header || !allowed.includes(header.kind)) throw new Error("type");
  const { width, height } = header;
  if (!width || !height || width > MAX_SIDE || height > MAX_SIDE || width * height > MAX_IMAGE_PIXELS) throw new Error("pixels");
  const image = await createImageBitmap(new Blob([file], { type: `image/${header.kind}` }));
  if (image.width * image.height > MAX_IMAGE_PIXELS) {
    image.close();
    throw new Error("pixels");
  }
  return image;
}

/** File name to show: no control or direction characters (they can disguise the extension) and not too long. */
export const safeName = (name: string) => name.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g, "").slice(0, 80) || "imagen";
