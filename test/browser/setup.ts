// Arranque común de las pruebas de navegador: compila las páginas de
// test/browser/fixture una sola vez, las sirve ya construidas (compilando al
// vuelo, cada carga tardaba segundos y las pruebas fallaban al azar) y abre un
// navegador (Chromium, o WebKit con BROWSER_ENGINE=webkit). Cada archivo de
// prueba llama `startBrowser` en su `beforeAll` y `close` en su `afterAll`.
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { type Browser, chromium, type Page, webkit } from 'playwright-core';
import { build, preview } from 'vite';
import solid from 'vite-plugin-solid';

const FIXTURE = path.join(import.meta.dir, 'fixture');

export interface BrowserEnv {
  /** Raíz del Vite de la fixture, con la barra final: `${url}fields.html`. */
  url: string;
  page: Page;
  close: () => Promise<void>;
}

// el Chromium que Playwright ya haya bajado, aunque sea de otra versión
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

let built: Promise<string> | undefined;

async function buildFixtures() {
  const outDir = await mkdtemp(path.join(tmpdir(), 'ui-fixtures-'));
  process.on('exit', () => rmSync(outDir, { recursive: true, force: true }));
  const pages = readdirSync(FIXTURE).filter((file) => file.endsWith('.html'));
  await build({
    configFile: false,
    root: FIXTURE,
    plugins: [solid()],
    logLevel: 'error',
    build: {
      outDir,
      minify: false,
      rollupOptions: {
        input: pages.map((file) => path.join(FIXTURE, file)),
      },
    },
  });
  return outDir;
}

export async function startBrowser(): Promise<BrowserEnv> {
  built ??= buildFixtures();
  const server = await preview({
    configFile: false,
    root: FIXTURE,
    logLevel: 'error',
    build: { outDir: await built },
    preview: { port: 0, host: '127.0.0.1' },
  });
  let browser: Browser | undefined;
  try {
    const address = server.httpServer.address();
    if (!address || typeof address === 'string') throw new Error('sin puerto');
    const url = `http://127.0.0.1:${address.port}/`;
    browser =
      process.env.BROWSER_ENGINE === 'webkit'
        ? await webkit.launch()
        : await chromium.launch({ executablePath: cachedChromium() });
    const page = await browser.newPage({
      viewport: { width: 390, height: 780 },
    });
    page.setDefaultTimeout(2000);
    const launched = browser;
    return {
      url,
      page,
      close: async () => {
        await launched.close();
        await server.close();
      },
    };
  } catch (error) {
    await browser?.close();
    await server.close();
    throw error;
  }
}
