// Builds the public files into ../docs/ (served by GitHub Pages).  npm install && npm run build
import { build } from 'esbuild';
import { readFileSync as read, writeFileSync as write, mkdirSync, cpSync, rmSync } from 'node:fs';
import { compile } from './template.mjs';

const OUT = '../docs', TMP = '.build';
const templates = { name: 'templates', setup(b) { b.onLoad({ filter: /\.html$/ }, (a) => ({ contents: compile(read(a.path, 'utf8')), loader: 'js' })); } };
const common = { bundle: true, plugins: [templates], logLevel: 'warning', legalComments: 'none' };

for (const f of ['index.html', 'assets/app.js', 'assets/style.css', 'assets/images']) rmSync(`${OUT}/${f}`, { recursive: true, force: true });
mkdirSync(`${OUT}/assets`, { recursive: true });
cpSync('src/images', `${OUT}/assets/images`, { recursive: true });
write(`${OUT}/.nojekyll`, '');

await build({ ...common, entryPoints: ['src/app.js'], outfile: `${OUT}/assets/app.js`, minify: true, format: 'iife', target: ['es2020'], banner: { js: '/* Preact (MIT) https://preactjs.com */' } });
await build({ ...common, stdin: { contents: '@import "./src/page.css";@import "./src/stage.css";', resolveDir: '.', loader: 'css' }, outfile: `${OUT}/assets/style.css`, minify: true, external: ['assets/*'], target: ['chrome105', 'safari16', 'firefox115'] });

// the first picture of the app is written into the HTML, so the page is readable before the script runs
await build({ ...common, entryPoints: ['src/server.js'], outfile: `${TMP}/server.mjs`, format: 'esm', platform: 'node' });
const { stage, layout } = await import(`./${TMP}/server.mjs`);
let html = read('src/page.html', 'utf8').replace('<!-- body -->', () => read('src/page.body.html', 'utf8').trim());
for (const [id, h] of [['stage', stage], ['layout', layout]]) html = html.replace(`<div id="${id}"></div>`, () => `<div id="${id}">${h}</div>`);
write(`${OUT}/index.html`, html);
rmSync(TMP, { recursive: true, force: true });
console.log('built', OUT);
