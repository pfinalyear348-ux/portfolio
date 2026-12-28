// Last step of "npm run build". Writes two pages:
//   index.html  the home page, already filled in, so it shows before the code has loaded
//   app.html    an empty page for every other address, such as /projects/cipher-visualizer
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { render } from './dist-server/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const assets = readdirSync('dist/assets');
const css = readFileSync(`dist/assets/${assets.find((f) => f.endsWith('.css'))}`, 'utf8');
const font = assets.find((f) => f.endsWith('.woff2'));

// Styles go inside the page, and the font starts downloading straight away: fewer trips to the server.
const page = template.replace(
  /<link rel="stylesheet"[^>]*>/,
  () => `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin><style>${css}</style>`,
);
const home = page.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
if (page === template || home === page) throw new Error('prerender: index.html did not have the expected parts');

writeFileSync('dist/app.html', page);
writeFileSync('dist/index.html', home);
rmSync('dist-server', { recursive: true });
