import sharp from "sharp";
import path from "node:path";

const src = path.resolve("public/hero-src.png");
const out = path.resolve("public/hero.png");

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const isDark = (idx) => {
  const r = data[idx];
  const g = data[idx + 1];
  const b = data[idx + 2];
  return Math.max(r, g, b) < 60; // umbral de "fondo negro"
};

// Flood fill desde los bordes: solo el negro conectado al borde es fondo.
// Así se preserva el cabello oscuro interior (no conectado al borde).
const bg = new Uint8Array(width * height);
const stack = [];

const pushIfBg = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const p = y * width + x;
  if (bg[p]) return;
  if (isDark(p * channels)) {
    bg[p] = 1;
    stack.push(p);
  }
};

for (let x = 0; x < width; x++) {
  pushIfBg(x, 0);
  pushIfBg(x, height - 1);
}
for (let y = 0; y < height; y++) {
  pushIfBg(0, y);
  pushIfBg(width - 1, y);
}

while (stack.length) {
  const p = stack.pop();
  const x = p % width;
  const y = (p - x) / width;
  pushIfBg(x + 1, y);
  pushIfBg(x - 1, y);
  pushIfBg(x, y + 1);
  pushIfBg(x, y - 1);
}

const touchesBg = (x, y) =>
  (x > 0 && bg[y * width + x - 1]) ||
  (x < width - 1 && bg[y * width + x + 1]) ||
  (y > 0 && bg[(y - 1) * width + x]) ||
  (y < height - 1 && bg[(y + 1) * width + x]);

// Aplicar transparencia al fondo. Solo se suaviza el contorno (pixeles
// no-fondo que tocan el fondo), para no perforar el cabello interior.
for (let p = 0; p < width * height; p++) {
  const idx = p * channels;
  if (bg[p]) {
    data[idx + 3] = 0;
    continue;
  }
  // Bolsas de negro encerradas (no alcanzadas por el flood-fill).
  // El fondo es negro puro (~0); el cabello castaño está muy por encima.
  if (Math.max(data[idx], data[idx + 1], data[idx + 2]) < 30) {
    data[idx + 3] = 0;
    continue;
  }
  const x = p % width;
  const y = (p - x) / width;
  if (touchesBg(x, y)) {
    const lum = Math.max(data[idx], data[idx + 1], data[idx + 2]);
    if (lum < 120) {
      data[idx + 3] = Math.round((lum / 120) * 255);
    }
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(out);

console.log(`hero.png generado: ${width}x${height}, fondo recortado por flood-fill`);
