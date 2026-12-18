import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pdfs = [
  ["cv/SergiSantanaCV_EN.pdf", "public/cv-sergi-santana.pdf"],
  ["cv/SergiSantanaCV_EN.pdf", "public/Sergi_Santana_Ruiz_CV.pdf"],
  ["cv/SergiSantanaCV_ES.pdf", "public/Sergi_Santana_Ruiz_CV_ES.pdf"],
  ["cv/SergiSantanaCV_CA.pdf", "public/Sergi_Santana_Ruiz_CV_CA.pdf"],
];

mkdirSync(path.join(root, "public"), { recursive: true });

for (const [source, destination] of pdfs) {
  const sourcePath = path.join(root, source);
  const destinationPath = path.join(root, destination);
  copyFileSync(sourcePath, destinationPath);
  console.log(`Copied ${source} to ${destination}`);
}
