// Wraps the page source (written in the Claude Artifact format, without <html>/<head>)
// into a standalone document that can be hosted on any HTTPS static host.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = readFileSync(new URL('./src/tujuway-entrance-gate.html', import.meta.url), 'utf8');
const doc = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#221c3d">
<link rel="icon" href="data:,">
</head>
<body>
${src}
</body>
</html>
`;
mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('./dist/index.html', import.meta.url), doc);
console.log('dist/index.html ditulis (' + Math.round(doc.length / 1024) + ' KB)');
