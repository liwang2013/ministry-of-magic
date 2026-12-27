// Re-creates the gallery screenshots in screenshots/.
//
//   npm i puppeteer-core
//   node scripts/screenshot.mjs              # every model
//   node scripts/screenshot.mjs gemini       # only files matching "gemini"
//
// Needs a local Chrome. Set CHROME_PATH if it is not in the macOS default location.
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Each page has its own UI, so each needs its own way to reach a scene.
const click = sel => page => page.evaluate(s => document.querySelector(s).click(), sel);
const select = (sel, value) => page => page.select(sel, value);

const models = {
  // Opus reads its settings from the URL hash, using "hall" for the atrium.
  'claude-opus-5.6': { hash: { paris: '#scene=paris', atrium: '#scene=hall' } },
  'claude-sonnet-5.6': { go: { atrium: click('[data-k="view"][data-v="atrium"]') } },
  'gemini-helium': { go: { atrium: click('.dock-btn[data-scene="atrium"]') } },
  // Neon's default Paris camera opens facing a blank wall, so use its Street preset.
  'gemini-4-neon': { go: { paris: click('[data-cam="street"]'), atrium: select('#ctrl-scene', 'atrium') } },
  'muse-spark-1.3': { go: { atrium: click('button[data-scene="atrium"]') } },
  'gpt-6.3-astra': { go: { atrium: select('#scene', 'Ministry atrium') } },
  'gpt-6.2-sol': { go: { atrium: click('#scenes button[title^="Ministry atrium"]') } },
  'deepseek-v4.1-flash-1214': { go: { atrium: select('#scene', 'ministry') } },
  'grok-bot': { go: { atrium: click('[data-scene="ministry"]') } },
};

const types = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.md': 'text/plain; charset=utf-8' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

await mkdir(join(root, 'screenshots'), { recursive: true });
// Headless Chrome with a real GPU occasionally drops mid-run, so every shot gets
// its own browser and a few attempts.
async function withPage(label, size, run) {
  for (let attempt = 1; ; attempt++) {
    let browser;
    try {
      browser = await puppeteer.launch({
        executablePath: chrome,
        args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'],
      });
      const page = await browser.newPage();
      await page.setViewport(size);
      await run(page);
      return;
    } catch (e) {
      console.log(`${label} attempt ${attempt} failed: ${e.message.split('\n')[0]}`);
      if (attempt === 3) throw e;
    } finally {
      await browser?.close().catch(() => {});
    }
  }
}

const only = process.argv[2];
for (const [name, cfg] of Object.entries(models)) {
  if (only && !name.includes(only)) continue;
  for (const scene of ['paris', 'atrium']) {
    await withPage(`${name}-${scene}`, { width: 1600, height: 1000 }, async page => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      // Skips Opus's opening camera flight; the other pages ignore it.
      await page.evaluateOnNewDocument(() => { window.__still = true; });
      await page.goto(`${base}/${name}.html${cfg.hash?.[scene] ?? ''}`, { waitUntil: 'load', timeout: 90_000 });
      await sleep(8000);
      const go = cfg.go?.[scene];
      if (go) {
        await go(page);
        await sleep(9000); // let transitions and camera moves finish
      }
      await page.screenshot({ path: join(root, 'screenshots', `${name}-${scene}.jpg`), type: 'jpeg', quality: 86 });
      console.log(`${name}-${scene}`, errors.length ? `errors: ${errors.slice(0, 3).join(' | ')}` : 'ok');
    });
  }
}

// Backdrops for the landing page: the same scenes with every overlay hidden.
if (!only || only === 'hero') {
  for (const [scene, hash] of [['paris', '#scene=paris'], ['atrium', '#scene=hall']]) {
    await withPage(`hero-${scene}`, { width: 1920, height: 1080 }, async page => {
      await page.evaluateOnNewDocument(() => { window.__still = true; });
      await page.goto(`${base}/claude-opus-5.6.html${hash}`, { waitUntil: 'load', timeout: 90_000 });
      await sleep(8000);
      await page.addStyleTag({ content: 'body > :not(canvas) { visibility: hidden !important }' });
      await sleep(500);
      await page.screenshot({ path: join(root, 'screenshots', `hero-${scene}.jpg`), type: 'jpeg', quality: 80 });
      console.log(`hero-${scene} ok`);
    });
  }
}

// Social card (Open Graph): one demo's two scenes split behind the title.
if (!only || only === 'social') {
  await withPage('social-preview', { width: 1200, height: 630 }, async page => {
    const shot = scene => `${base}/screenshots/hero-${scene}.jpg`;
    const img = 'position:absolute;width:1200px;height:630px;object-fit:cover';
    await page.goto(`${base}/prompt.md`);
    await page.setContent(`<body style="margin:0;width:1200px;height:630px;overflow:hidden;background:#07130f;color:#f3e3b5;font-family:Georgia,serif">
      <img src="${shot('paris')}" style="${img};clip-path:polygon(0 0,58% 0,42% 100%,0 100%)">
      <img src="${shot('atrium')}" style="${img};clip-path:polygon(58% 0,100% 0,100% 100%,42% 100%)">
      <div style="position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(4,10,8,.95))"></div>
      <div style="position:absolute;left:56px;bottom:48px">
        <div style="font-size:66px">Ministry of Magic</div>
        <div style="font:27px system-ui,sans-serif;color:#d9e8df;margin-top:10px">One prompt · Nine models · Procedural 3D worlds in your browser</div>
      </div>`, { waitUntil: 'load' });
    await page.screenshot({ path: join(root, 'screenshots', 'social-preview.jpg'), type: 'jpeg', quality: 86 });
    console.log('social-preview ok');
  });
}

server.close();
