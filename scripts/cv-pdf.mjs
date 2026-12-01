// Renders /profile to private/<Name>-CV.pdf with headless Chrome, so the
// download serves one fixed file instead of depending on each visitor's
// print dialog (paper size, margins, scale, background graphics).
//
//   npm run cv:pdf
//
// Builds the site, serves the prerendered pages locally, prints the page at
// A4 with the page's own print styles, refuses to write more than two pages,
// and saves the file into private/. It is not a public file: the download
// form's function (/api/profile-pdf) bundles and serves it. Run this after
// changing career, project or contact data, then commit the PDF.
//
// Needs Google Chrome or Chromium. Set CHROME_PATH if it is not found.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { cvPdf } from '../src/data/site.js';

const PORT = 4329;
const DEBUG_PORT = 9339;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const chromePath = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((path) => path && existsSync(path));
if (!chromePath) {
  console.error('cv:pdf — Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.');
  process.exit(1);
}

async function waitFor(url, label) {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {}
    await sleep(250);
  }
  throw new Error(`${label} did not respond at ${url}`);
}

console.log('cv:pdf — building the site');
const build = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit' });
if (build.status !== 0) process.exit(build.status ?? 1);

// The Vercel adapter has no `astro preview`, so serve the prerendered pages
// from its build output with a small static server.
const STATIC = join('.vercel', 'output', 'static');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon', '.xml': 'application/xml',
};
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = join(STATIC, normalize(path).replace(/^(\.\.[/\\])+/, ''));
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(PORT);
const profile = mkdtempSync(join(tmpdir(), 'cv-pdf-'));
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });

// Chrome keeps writing to its profile for a moment after being told to
// quit, so wait for it to exit before removing the folder.
const cleanup = async () => {
  server.close();
  const exited = new Promise((resolve) => chrome.once('exit', resolve));
  chrome.kill();
  await Promise.race([exited, sleep(3000)]);
  // Chrome's crash reporter can hold the folder briefly; retry the delete.
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch {}
};

try {
  await waitFor(`http://localhost:${PORT}/profile/`, 'the static server');
  const targets = await (await waitFor(`http://127.0.0.1:${DEBUG_PORT}/json`, 'Chrome')).json();
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve) => ws.addEventListener('open', resolve));

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, (msg) => (msg.error ? reject(new Error(`${method}: ${msg.error.message}`)) : resolve(msg.result)));
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  console.log('cv:pdf — rendering /profile');
  await send('Page.enable');
  await send('Emulation.setEmulatedMedia', { media: 'print', features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.navigate', { url: `http://localhost:${PORT}/profile/` });
  // Wait for web fonts and the photo, so the PDF never embeds fallbacks.
  await sleep(1000);
  await send('Runtime.evaluate', {
    awaitPromise: true,
    expression: `Promise.all([document.fonts.ready, ...[...document.images].map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))])`,
  });

  const { data } = await send('Page.printToPDF', {
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
    generateTaggedPDF: true,
  });
  ws.close();

  const pdf = Buffer.from(data, 'base64');
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pages < 1 || pages > 2) throw new Error(`the CV rendered to ${pages} pages; tighten the print styles in src/pages/profile.astro`);

  writeFileSync(join('private', cvPdf), pdf);
  console.log(`cv:pdf — wrote private/${cvPdf} (${pages} page${pages === 1 ? '' : 's'}, ${Math.round(pdf.length / 1024)} KB). Commit it; the next deploy ships it.`);
} catch (error) {
  console.error(`cv:pdf — ${error.message}`);
  process.exitCode = 1;
} finally {
  await cleanup();
}
