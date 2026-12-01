/**
 * Executa o teste de fumaça: cria ambiente jsdom global,
 * compila scripts/smoke.jsx com esbuild e valida o render.
 */
import { JSDOM } from 'jsdom';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(process.cwd());
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  pretendToBeVisual: true,
  url: 'https://grafica-sublirapida.vercel.app/',
});

const { window } = dom;

// Globais de browser para módulos React/framer-motion/swiper
for (const key of [
  'window',
  'document',
  'navigator',
  'location',
  'history',
  'HTMLElement',
  'HTMLIFrameElement',
  'SVGElement',
  'Element',
  'Node',
  'getComputedStyle',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'localStorage',
  'sessionStorage',
  'CustomEvent',
  'Event',
  'MutationObserver',
]) {
  if (window[key] !== undefined) {
    try {
      globalThis[key] = window[key];
    } catch {
      /* ignorar propriedades readonly */
    }
  }
}

globalThis.matchMedia =
  window.matchMedia ||
  (() => ({
    matches: false,
    media: '',
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false;
    },
  }));

class FakeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver = FakeObserver;
globalThis.ResizeObserver = FakeObserver;
if (!window.IntersectionObserver) window.IntersectionObserver = FakeObserver;
if (!window.ResizeObserver) window.ResizeObserver = FakeObserver;

// Compilar o teste com esbuild (o Vite já inclui esbuild)
execSync(
  'node_modules/.bin/esbuild scripts/smoke.jsx --bundle --format=cjs --platform=node ' +
    '--jsx=automatic --loader:.css=empty --define:process.env.NODE_ENV=\\"production\\" ' +
    '--outfile=scripts/.smoke.bundle.cjs --log-level=warning',
  { cwd: root, stdio: 'inherit' }
);

const { createRequire } = await import('node:module');
const require = createRequire(import.meta.url);
require(path.join(root, 'scripts/.smoke.bundle.cjs'));

// Validar que todas as imagens referenciadas existem em disco
import { readdirSync, readFileSync, statSync } from 'node:fs';

function collectImageRefs(dir, refs = new Set()) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) collectImageRefs(full, refs);
    else if (/\.(jsx?|mjs)$/.test(entry)) {
      const content = readFileSync(full, 'utf8');
      for (const m of content.matchAll(/\/images\/[a-z0-9-]+\.png/g)) refs.add(m[0]);
    }
  }
  return refs;
}

const refs = collectImageRefs(path.join(root, 'src'));
const missing = [...refs].filter((r) => !statSyncSafe(path.join(root, 'public', r)));

function statSyncSafe(p) {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
}

if (missing.length) {
  console.error('IMAGENS EM FALTA:');
  for (const m of missing) console.error(' -', m);
  process.exit(1);
}

console.log(`Imagens validadas: ${refs.size} referências, todas existem em public/.`);
