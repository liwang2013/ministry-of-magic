// Builds the animated README banner: every model in turn over a thumbnail strip.
//
//   npm i puppeteer-core
//   node scripts/banner.mjs
//
// Needs a local Chrome and img2webp (brew install webp). The model list comes from
// index.html and the images from screenshots/, so run screenshot.mjs first.
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const page0 = await readFile(join(root, 'index.html'), 'utf8');
const models = new Function(`return ${page0.match(/const MODELS = (\[[\s\S]*?\n\]);/)[1]}`)();
const shots = await Promise.all(models.map(async m => {
  const read = async scene => `data:image/jpeg;base64,${(await readFile(join(root, 'screenshots', `${m.id}-${scene}.jpg`))).toString('base64')}`;
  return { ...m, paris: await read('paris'), atrium: await read('atrium') };
}));

const html = current => {
  const m = shots[current];
  return `<body>
<style>
  body{margin:0;width:1200px;height:675px;overflow:hidden;position:relative;background:#07130f;color:#fff;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
  div,img,svg{position:absolute}
  /* Images are scaled up to crop away each page's own header and control panel. */
  .half{top:0;width:1200px;height:675px}
  .half img{top:-128px;width:1296px;height:810px}
  .shade{inset:0;background:linear-gradient(rgba(4,10,8,.55),transparent 22%,transparent 70%,rgba(4,10,8,.9) 86%,#06100c)}
  .title{left:40px;top:24px;font:60px Georgia,"Songti SC",serif;color:#f6e3ad;text-shadow:0 3px 14px #000}
  .model{right:32px;top:32px;padding:10px 22px;border-radius:40px;background:rgba(5,14,10,.82);border:2px solid #d9b45c;font-size:28px;font-weight:700}
  .strip{left:28px;right:28px;bottom:26px;height:92px;display:flex;gap:10px}
  .strip div{position:relative;flex:1;overflow:hidden;border-radius:10px;border:3px solid transparent;opacity:.5}
  .strip div.on{opacity:1;border-color:#ffd56a;box-shadow:0 0 18px rgba(255,213,106,.8)}
  .strip img{left:0;top:-22%;height:135%;width:135%;object-fit:cover}
</style>
<div class="half" style="clip-path:polygon(0 0,57% 0,43% 100%,0 100%)"><img src="${m.paris}" style="left:-190px"></div>
<div class="half" style="clip-path:polygon(57% 0,100% 0,100% 100%,43% 100%)"><img src="${m.atrium}" style="left:350px"></div>
<div class="shade"></div>
<div class="title">Ministry of Magic</div>
<div class="model">${m.name}</div>
<div class="strip">${shots.map((s, i) => `<div class="${i === current ? 'on' : ''}"><img src="${s.paris}"></div>`).join('')}</div>`;
};

const tmp = await mkdtemp(join(tmpdir(), 'banner-'));
const browser = await puppeteer.launch({ executablePath: chrome });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 675 });
  const frames = [];
  for (let i = 0; i < shots.length; i++) {
    await page.setContent(html(i), { waitUntil: 'load' });
    const png = join(tmp, `${i}.png`);
    await writeFile(png, await page.screenshot());
    frames.push('-d', '1800', '-lossy', '-q', '78', '-m', '6', png);
  }
  execFileSync('img2webp', ['-loop', '0', ...frames, '-o', join(root, 'screenshots', 'banner.webp')]);
  console.log('banner.webp ok');
} finally {
  await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
