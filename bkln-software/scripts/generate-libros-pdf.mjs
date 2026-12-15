// ================================================================
// scripts/generate-libros-pdf.mjs
// Genera el PDF descargable de los libros de /public:
//   Python desde cero     → public/libro/libro-python.pdf
//   IA y Machine Learning → public/libro-ia/libro-ia.pdf
//   Azure AZ-900          → public/libro-az900/libro-az900.pdf
// (El de Odoo 19 se genera con su propio build, fuera de este repo.)
//
// Sin dependencias: sirve /public con un servidor local, abre Chrome
// (o Edge) sin ventana y le pide el PDF por el protocolo DevTools.
// Necesita internet: los libros cargan React, Babel y las fuentes.
//
// Uso:
//   npm run pdf:libros               → los tres
//   npm run pdf:libros -- az900 ia   → solo esos
// ================================================================

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');

const BROWSERS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

const MM = 1 / 25.4; // pulgadas por milímetro (printToPDF trabaja en pulgadas)

const BOOKS = {
  python: {
    title: 'Python desde cero',
    url: '/libro/print.html',
    out: 'libro/libro-python.pdf',
    // Nota al lector + 24 capítulos
    ready: `window.__PRINT_READY === true && document.querySelectorAll('.chapter-header').length >= 25`,
    margin: { top: 18, right: 20, bottom: 18, left: 22 },
  },
  ia: {
    title: 'IA y Machine Learning con Python',
    url: '/libro-ia/print.html',
    out: 'libro-ia/libro-ia.pdf',
    // Nota al lector + 16 capítulos + Libro III en preparación
    ready: `window.__PRINT_READY === true && document.querySelectorAll('.chapter-header').length >= 18`,
    margin: { top: 18, right: 20, bottom: 18, left: 22 },
  },
  az900: {
    title: 'Azure Fundamentals · AZ-900',
    url: '/libro-az900/index.html?pdf',
    out: 'libro-az900/libro-az900.pdf',
    // Nota + 15 módulos + simulacro + glosario + consejos, y el último ya pintado
    ready: `document.querySelectorAll('article header').length >= 19 && document.body.innerText.includes('Consejos para el día del examen')`,
    margin: { top: 16, right: 0, bottom: 16, left: 0 },
  },
};

// ---------- Servidor estático de /public ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.jsx': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf',
};

function serve() {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path.join(PUBLIC, rel);
    if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

// ---------- Navegador sin ventana + DevTools ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function launchBrowser() {
  const exe = BROWSERS.find(p => fs.existsSync(p));
  if (!exe) throw new Error('No encuentro Chrome ni Edge.');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'bkln-libros-'));
  const proc = spawn(exe, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });

  // Chrome escribe el puerto elegido en DevToolsActivePort
  const portFile = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100);
  const port = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find(t => t.type === 'page');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

  let nextId = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      const d = msg.params.exceptionDetails;
      // Sin la pila: el mensaje (y, si es de Babel, el trozo de código) basta
      const text = (d.exception?.description || d.text).split('\n').filter(l => !/^\s+at /.test(l)).join('\n');
      if (!errors.includes(text)) errors.push(text);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable'); // para recibir Runtime.exceptionThrown

  const exited = new Promise(resolve => proc.once('exit', resolve));
  const close = async () => {
    // Cierre ordenado: si no, Chrome aún tiene abiertos archivos del perfil temporal
    send('Browser.close').catch(() => { });
    await Promise.race([exited, sleep(5000)]);
    ws.close();
    proc.kill();
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      console.warn(`  (no se pudo borrar el perfil temporal ${profile})`);
    }
  };
  return { send, errors, close };
}

async function evaluate(send, expression) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return r.result.value;
}

function band(text, right, side) {
  return `<div style="width:100%;padding:0 ${side}mm;box-sizing:border-box;font-family:'JetBrains Mono',Consolas,monospace;font-size:7px;color:#9a8f80;display:flex;justify-content:space-between"><span>${text}</span><span>${right}</span></div>`;
}

async function generate(browser, base, key) {
  const book = BOOKS[key];
  const { send, errors } = browser;
  const out = path.join(PUBLIC, book.out);
  console.log(`\n📚  ${book.title}`);

  errors.length = 0;
  const url = base + book.url;
  await send('Page.navigate', { url });

  // Comprobar también la URL, para no dar por bueno el libro anterior
  const t0 = Date.now();
  while (!(await evaluate(send, `location.href === ${JSON.stringify(url)} && !!(${book.ready})`))) {
    if (Date.now() - t0 > 120_000) {
      throw new Error(`No terminó de cargar en 2 min.${errors.length ? ' Errores: ' + errors.join(' | ') : ''}`);
    }
    await sleep(500);
  }
  await evaluate(send, 'document.fonts.ready.then(() => true)');
  await sleep(1500); // fuentes e imágenes rezagadas
  console.log(`  → cargado en ${Math.round((Date.now() - t0) / 1000)} s`);

  const side = Math.max(book.margin.left, 14);
  const { data } = await send('Page.printToPDF', {
    paperWidth: 210 * MM, paperHeight: 297 * MM,
    marginTop: book.margin.top * MM, marginBottom: book.margin.bottom * MM,
    marginLeft: book.margin.left * MM, marginRight: book.margin.right * MM,
    printBackground: true,
    // PDF etiquetado (accesible) con marcadores de capítulos, como el de Odoo.
    // Sin etiquetas pesa ~20 % menos, pero Chrome deja de generar los marcadores.
    generateTaggedPDF: true,
    generateDocumentOutline: true,
    displayHeaderFooter: true,
    headerTemplate: band(`// ${book.title}`, 'BKLN Software &amp; Systems · bklnsoftware.tech', side),
    footerTemplate: band('hello@bklnsoftware.tech · +240 222 798 086', '<span class="pageNumber"></span> / <span class="totalPages"></span>', side),
  });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(`  ✓ ${path.relative(ROOT, out)}  (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  if (errors.length) console.log(`  ⚠ errores en la página: ${errors.join(' | ')}`);
}

// ---------- main ----------
const wanted = process.argv.slice(2).filter(a => BOOKS[a]);
const keys = wanted.length ? wanted : Object.keys(BOOKS);

const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();
let failed = false;
try {
  for (const key of keys) {
    try {
      await generate(browser, base, key);
    } catch (e) {
      failed = true;
      console.error(`  ✗ ${e.message}`);
    }
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
