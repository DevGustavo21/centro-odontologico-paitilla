import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/team");
// Las imágenes son 477x477 con un banner azul en la franja inferior.
// Recortamos los últimos ~118px para eliminar el banner, dejando el retrato.
const KEEP_HEIGHT = 360;

const files = (await readdir(dir)).filter((f) => f.endsWith(".png"));

for (const file of files) {
  const src = path.join(dir, file);
  const tmp = path.join(dir, `cropped-${file}`);
  await sharp(src)
    .extract({ left: 0, top: 0, width: 477, height: KEEP_HEIGHT })
    .toFile(tmp);
  console.log(`cropped ${file} -> 477x${KEEP_HEIGHT}`);
}
console.log("done");
