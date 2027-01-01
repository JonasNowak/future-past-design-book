import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';

const ROOT = '/home/antigravity/design-book';
const OUT = process.argv[2] || path.join(ROOT, 'dist/future-past-design-book.html');
const TMP_OUT = path.join(ROOT, '.standalone-tmp');

fs.rmSync(TMP_OUT, { recursive: true, force: true });

await build({
  root: ROOT,
  logLevel: 'silent',
  build: {
    outDir: TMP_OUT,
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: path.join(ROOT, 'src/standalone-app.js'),
      name: 'FuturePastDesignBook',
      formats: ['iife'],
      fileName: () => 'bundle.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: 'bundle.[ext]',
      },
    },
  },
});

const bundledJs = fs.readFileSync(path.join(TMP_OUT, 'bundle.js'), 'utf8');
const cssFiles = fs.readdirSync(TMP_OUT).filter((f) => f.endsWith('.css'));
const bundledDesignCss = cssFiles.map((f) => fs.readFileSync(path.join(TMP_OUT, f), 'utf8')).join('\n');
fs.rmSync(TMP_OUT, { recursive: true, force: true });

// Inline vendored SIL OFL fonts as base64 data URIs
const fontsCssRaw = fs.readFileSync(path.join(ROOT, 'src/styles/fonts.css'), 'utf8');
const inlinedFontsCss = fontsCssRaw.replace(/url\("(?:\/future-past-design-book)?\/fonts\/([^"]+)"\)/g, (_m, fname) => {
  const fp = path.join(ROOT, 'public/fonts', fname);
  const buf = fs.readFileSync(fp);
  const mime = fname.endsWith('.woff2') ? 'font/woff2' : 'font/ttf';
  return `url("data:${mime};base64,${buf.toString('base64')}")`;
});

const bookCss = fs.readFileSync(path.join(ROOT, 'src/styles/book.css'), 'utf8');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Future-Past Design Book — 7 Systems including DE-CLARUS</title>
  <style>
${inlinedFontsCss}
${bookCss}
${bundledDesignCss}
  </style>
</head>
<body>
  <header class="book-nav">
    <div class="book-nav-inner">
      <a href="#/" class="book-brand">
        <span>FUTURE—PAST</span>
        <span class="book-brand-folio">DESIGN MONOGRAPH · 7 SYSTEMS</span>
      </a>
      <nav class="book-nav-links" aria-label="Primary navigation">
        <a href="#/" class="book-nav-link" data-route="/">Cover</a>
        <a href="#/compare" class="book-nav-link" data-route="/compare">Compare</a>
        <a href="#/music" class="book-nav-link" data-route="/music">Music Studio (3×)</a>
        <span class="book-nav-sep" aria-hidden="true"></span>
        <a href="#/book/nothing" class="book-nav-link" data-route="/book/nothing">01 Nothing</a>
        <a href="#/book/teenage-engineering" class="book-nav-link" data-route="/book/teenage-engineering">02 TE</a>
        <a href="#/book/bauhaus" class="book-nav-link" data-route="/book/bauhaus">03 Bauhaus</a>
        <a href="#/book/suckless" class="book-nav-link" data-route="/book/suckless">04 suckless</a>
        <a href="#/book/metro" class="book-nav-link" data-route="/book/metro">05 Metro</a>
        <a href="#/book/antigravity" class="book-nav-link" data-route="/book/antigravity">06 Antigravity</a>
        <a href="#/book/de-clarus" class="book-nav-link" data-route="/book/de-clarus">07 DE-CLARUS</a>
      </nav>
    </div>
  </header>

  <main id="app-main"></main>

  <footer class="book-footer">
    <span>FUTURE—PAST DESIGN BOOK · Minimalism with Latent Material Complexity</span>
    <span>6 Specialist Subagent Editions · 100% Self-Contained Offline HTML + Embedded SIL OFL Fonts</span>
  </footer>

  <div id="book-copy-toast" class="copy-toast" role="status" aria-live="polite"></div>

  <script>
${bundledJs.replace(/<\/script>/gi, '<\\/script>')}
  </script>
</body>
</html>
`;

fs.writeFileSync(OUT, html, 'utf8');
console.log(`Built standalone HTML artifact: ${OUT} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB)`);
