// Qué cambió a la vista respecto a un commit, sin imágenes: levanta el
// playground de ese commit y el del árbol de trabajo, anota los estilos
// calculados de cada elemento (en cada tema y página, y con cada capa abierta)
// y compara el texto.
//
//   bun run visual [ref]        (ref: HEAD por defecto)
//
// Sale con 1 si hay diferencias. No ve animaciones ni gestos.
import { execSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  realpathSync,
  rmSync,
} from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const ref = process.argv[2] ?? 'HEAD';
const root = path.resolve(import.meta.dirname, '..');
const THEMES = ['ui', 'colaboradocs claro', 'colaboradocs oscuro'];
const PAGES = ['componentes', 'sheets', 'menús', 'confirmaciones'];
const PROPS = [
  'width',
  'height',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'color',
  'background-color',
  'border-top-width',
  'border-top-style',
  'border-top-color',
  'border-radius',
  'padding',
  'margin',
  'gap',
  'box-shadow',
  'opacity',
  'backdrop-filter',
  'stroke-width',
];
const MAX_LINES = 30;
const SETTLE_MS = 80;

// El Chromium que Playwright ya haya bajado, aunque sea de otra versión: así no
// hay que bajar otro. Sin ninguno, falla con el aviso de Playwright.
function cachedChromium() {
  const cache = path.join(homedir(), 'Library/Caches/ms-playwright');
  if (!existsSync(cache)) return undefined;
  const newest = readdirSync(cache)
    .filter((name) => name.startsWith('chromium_headless_shell-'))
    .sort()
    .at(-1);
  if (!newest) return undefined;
  const binary = path.join(
    cache,
    newest,
    'chrome-headless-shell-mac-arm64/chrome-headless-shell',
  );
  return existsSync(binary) ? binary : undefined;
}

async function serve(dir) {
  const server = await createServer({
    root: dir,
    configFile: path.join(dir, 'vite.config.ts'),
    logLevel: 'error',
    server: { port: 0, strictPort: false, host: '127.0.0.1' },
  });
  await server.listen();
  const { port } = server.httpServer.address();
  return { url: `http://127.0.0.1:${port}/`, close: () => server.close() };
}

// Corre en el navegador: estilos de lo visible bajo `selector`.
function dump({ selector, props }) {
  const out = {};
  const name = (el) => {
    // CSS Modules: `_btn_1a2b3_7` -> `btn` (el hash cambia al editar la hoja)
    const classes = [...el.classList]
      .map((c) => c.replace(/^_(.+)_[a-z0-9]{5}_\d+$/i, '$1'))
      .join('.');
    return el.tagName.toLowerCase() + (classes ? `.${classes}` : '');
  };
  const visit = (el, key) => {
    const style = getComputedStyle(el);
    if (style.display === 'none') return;
    out[key] = Object.fromEntries(
      props.map((p) => [p, style.getPropertyValue(p)]),
    );
    const seen = {};
    for (const child of el.children) {
      const base = name(child);
      seen[base] = (seen[base] ?? 0) + 1;
      visit(child, `${key} > ${base}[${seen[base]}]`);
    }
  };
  document.querySelectorAll(selector).forEach((el, i) => {
    visit(el, `${name(el)}[${i + 1}]`);
  });
  return out;
}

async function snapshot(browser, url) {
  const page = await browser.newPage({
    viewport: { width: 430, height: 900 },
    reducedMotion: 'reduce',
  });
  const states = {};
  const load = async (theme, hash) => {
    await page.goto('about:blank');
    await page.goto(`${url}?tema=${encodeURIComponent(theme)}#${hash}`);
    await page.addStyleTag({
      content: '*{transition:none!important;animation:none!important}',
    });
    await page.waitForSelector('.pg');
    await page.waitForTimeout(SETTLE_MS);
  };
  // los botones que abren cosas: los de los escenarios, no los del playground
  const triggers = () =>
    page
      .locator(
        '.pg button:not(.pg__nav button):not(.pg__card:has(.pg__tuning) button)',
      )
      // los de las capas cerradas están en el DOM y cada intento espera en vano
      .filter({ visible: true });
  for (const theme of THEMES) {
    for (const hash of PAGES) {
      await load(theme, hash);
      const at = `${theme} · ${hash}`;
      states[at] = await page.evaluate(dump, {
        selector: '.pg',
        props: PROPS,
      });
      if (hash === 'componentes') continue;
      const count = await triggers().count();
      for (let i = 0; i < count; i++) {
        await load(theme, hash);
        await triggers()
          .nth(i)
          .click({ timeout: 1000 })
          .catch(() => {});
        await page.waitForTimeout(SETTLE_MS);
        const layer = await page.evaluate(dump, {
          selector: ':popover-open, dialog[open]',
          props: PROPS,
        });
        if (Object.keys(layer).length) states[`${at} · abre ${i + 1}`] = layer;
      }
    }
  }
  await page.close();
  return states;
}

function compare(before, after) {
  const changes = new Map();
  const note = (what, where) => {
    const entry = changes.get(what) ?? { count: 0, where };
    entry.count += 1;
    changes.set(what, entry);
  };
  const short = (key) => key.split(' > ').slice(-2).join(' > ');
  for (const state of new Set([
    ...Object.keys(before),
    ...Object.keys(after),
  ])) {
    const a = before[state];
    const b = after[state];
    if (!a || !b) {
      note(`estado ${a ? 'desaparece' : 'nuevo'}`, state);
      continue;
    }
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const where = `${state} · ${short(key)}`;
      if (!a[key] || !b[key]) {
        note(`${a[key] ? 'quitado' : 'nuevo'}: ${short(key)}`, state);
        continue;
      }
      for (const prop of PROPS)
        if (a[key][prop] !== b[key][prop])
          note(
            `${short(key).replace(/\[\d+\]/g, '')} ${prop}: ${a[key][prop]} → ${b[key][prop]}`,
            where,
          );
    }
  }
  return [...changes].sort((x, y) => y[1].count - x[1].count);
}

// realpath: en macOS tmpdir es un enlace y Vite no resolvería los imports
const base = realpathSync(mkdtempSync(path.join(tmpdir(), 'ui-visual-')));
let browser;
const servers = [];
let failed = false;
try {
  execSync(`git archive ${ref} | tar -x -C "${base}"`, { cwd: root });
  execSync('bun install --frozen-lockfile', { cwd: base, stdio: 'ignore' });
  servers.push(await serve(base), await serve(root));
  browser = await chromium.launch({ executablePath: cachedChromium() });
  const [before, after] = await Promise.all(
    servers.map((server) => snapshot(browser, server.url)),
  );
  const changes = compare(before, after);
  const total = Object.keys(after).length;
  if (!changes.length) console.log(`Sin cambios (${total} estados, ${ref}).`);
  else {
    failed = true;
    console.log(`${changes.length} cambios contra ${ref} (${total} estados):`);
    for (const [what, { count, where }] of changes.slice(0, MAX_LINES))
      console.log(`×${count}  ${what}   [${where}]`);
    if (changes.length > MAX_LINES)
      console.log(`… y ${changes.length - MAX_LINES} más`);
  }
} finally {
  await browser?.close();
  await Promise.all(servers.map((server) => server.close()));
  rmSync(base, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
