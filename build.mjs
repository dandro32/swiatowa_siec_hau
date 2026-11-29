import { build, context } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const watch = process.argv.includes('--watch');
const opts = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outfile: 'dist/bundle.js',
  jsx: 'automatic',
  jsxImportSource: 'preact',
  loader: { '.json': 'json' },
  minify: !watch,
  sourcemap: watch,
  target: 'es2020',
  logLevel: 'info',
};
const copyPublic = () => cpSync('public', 'dist', { recursive: true });

if (watch) {
  mkdirSync('dist', { recursive: true });
  copyPublic();
  const ctx = await context({ ...opts, plugins: [{ name: 'copy', setup: (b) => b.onEnd(copyPublic) }] });
  await ctx.watch();
} else {
  rmSync('dist', { recursive: true, force: true });
  mkdirSync('dist', { recursive: true });
  copyPublic();
  await build(opts);
  bustCache();
}

// Cache-busting: GitHub Pages każe przeglądarkom trzymać pliki 10 min. Dopisujemy do adresów
// bundle.js i styles.css skrót ich zawartości (?v=…), żeby nowa wersja pobierała się od razu.
function bustCache() {
  const hash = (f) => createHash('sha256').update(readFileSync(`dist/${f}`)).digest('hex').slice(0, 10);
  let html = readFileSync('dist/index.html', 'utf8');
  for (const f of ['bundle.js', 'styles.css']) {
    const before = html;
    html = html.replace(`"${f}"`, `"${f}?v=${hash(f)}"`);
    if (html === before) throw new Error(`Nie znaleziono "${f}" w index.html`);
  }
  writeFileSync('dist/index.html', html);
}
