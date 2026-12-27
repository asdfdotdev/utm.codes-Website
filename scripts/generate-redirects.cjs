/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const { REDIRECTS } = require('../src/lib/config/redirects.ts');
const OUT_DIR = path.join(__dirname, '../', 'out');

Object.entries(REDIRECTS).forEach(([source, destination]) => {
  const cleanSource = source.startsWith('/') ? source : '/' + source;
  const targetDir = path.join(OUT_DIR, cleanSource);
  const targetFile = path.join(targetDir, 'index.html');

  fs.mkdirSync(targetDir, { recursive: true });

  const htmlContent = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Redirecting...</title>
    <meta http-equiv="refresh" content="0; url=${destination}">
    <link rel="canonical" href="${destination}">
    <script>window.location.replace("${destination}");</script>
  </head>
  <body>
    <p>Redirecting to <a href="${destination}">${destination}</a>...</p>
  </body>
</html>`;

  fs.writeFileSync(targetFile, htmlContent, 'utf8');
  console.log(`Generated redirect: ${source} -> ${destination}`);
});
