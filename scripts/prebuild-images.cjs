/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(process.cwd(), 'public');
const disallowedPaths = ['favicon/', 'social/'];
const supportedExts = ['.png', '.jpg', '.jpeg'];

const targetWidths = [400, 800, 1200, 1920, 2560];

fs.readdirSync(publicDir, { recursive: true }).forEach((file) => {
  const ext = path.extname(file).toLowerCase();

  if (disallowedPaths.some((prefix) => file.startsWith(prefix))) return;
  if (file.match(/-\d+w\.webp$/)) return;

  if (supportedExts.includes(ext)) {
    const inputPath = path.join(publicDir, file);
    const basePath = inputPath.replace(new RegExp(`${ext}$`, 'i'), '');

    targetWidths.forEach((width) => {
      const outputPath = `${basePath}-${width}w.webp`;

      if (!fs.existsSync(outputPath)) {
        sharp(inputPath)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(outputPath)
          .then(() => {
            const relLog = path.relative(publicDir, outputPath);
            console.log(`Generated Variant: public/${relLog}`);
          })
          .catch((err) => console.error(`Error processing ${file} at ${width}w:`, err));
      }
    });
  }
});
