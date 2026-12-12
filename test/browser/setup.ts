// Arranque común de las pruebas de navegador: un Vite sobre test/browser/fixture
// y un navegador (Chromium, o WebKit con BROWSER_ENGINE=webkit). Cada archivo de
// prueba llama `startBrowser` en su `beforeAll` y `close` en su `afterAll`.
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { type Browser, chromium, type Page, webkit } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import solid from 'vite-plugin-solid';

const ROOT = path.join(import.meta.dir, '../..');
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

export async function startBrowser(): Promise<BrowserEnv> {
  const server: ViteDevServer = await createServer({
    configFile: false,
    root: FIXTURE,
    plugins: [solid()],
    logLevel: 'error',
    server: { port: 0, host: '127.0.0.1', fs: { allow: [ROOT] } },
  });
  let browser: Browser | undefined;
  try {
    await server.listen();
    const address = server.httpServer?.address();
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
