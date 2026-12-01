import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const site = resolve('_site');
await rm(site, { recursive: true, force: true });
await mkdir(site);
const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0');
for (const path of tracked.filter(path => /^(?:assets\/|resume\/(?:en\.html|it\.html|resume\.css)$|(?:CNAME|\.nojekyll|[^/]+\.(?:html|css|js|svg|ico|png))$)/.test(path))) {
  await cp(path, resolve(site, path));
}

const fonts = ['inter', 'jetbrains-mono'];
for (const font of fonts) {
  const packageDir = 'node_modules/@fontsource-variable/' + font;
  await cp(packageDir + '/files/' + font + '-latin-wght-normal.woff2', resolve(site, 'resume', font + '.woff2'));
  await cp(packageDir + '/LICENSE', resolve(site, 'resume', font + '-LICENSE.txt'));
}

const publicLinks = [
  'https://caspel.dev/',
  'https://github.com/caspel26',
  'https://www.linkedin.com/in/giuseppe-casillo-3737b128b',
];
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.pdf': 'application/pdf', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer((request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const path = resolve(site, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!path.startsWith(site + sep)) return response.writeHead(404).end();
  const stream = createReadStream(path);
  stream.once('error', () => response.writeHead(404).end());
  stream.once('open', () => {
    response.setHeader('Content-Type', types[extname(path)] ?? 'application/octet-stream');
    stream.pipe(response);
  });
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const url = 'http://127.0.0.1:' + server.address().port;
const poppler = (command, args) => execFileSync(command, args, { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
const decode = text => text.normalize('NFKC').replace(/[•\s]+/gu, ' ').trim();

function assertPublic(text, label) {
  const restricted = [
    /mailto:|tel:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i,
    /(?:\+?\d[\s().-]*){7,}/,
    /\b(?:date of birth|born on|data di nascita|nato il|residential address|indirizzo di residenza|street address)\b/i,
    /\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/,
    /\b(?:via|viale|piazza|street|avenue|road)\s+[\p{L} .’'-]+[, ]+\d+\b/iu,
  ];
  assert.ok(restricted.every(pattern => !pattern.test(text)), label + ' contains possible private information');
}

async function generate(page, locale) {
  const source = 'resume/' + locale + '.html';
  const html = await readFile(resolve(site, source), 'utf8');
  // Vector path coordinates are numeric and can resemble phone numbers.
  assertPublic(html.replace(/<path\b[^>]*>/gi, tag => tag.replace(/\bd="[Mm][0-9A-Za-z.,+\s-]*"/g, '')), source);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto(url + '/' + source);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  assert.deepEqual(await page.evaluate(() => [...document.fonts].map(font => [font.family, font.status])), [
    ['Inter', 'loaded'], ['JetBrains Mono', 'loaded'],
  ]);
  assert.equal(await page.locator('html').getAttribute('lang'), locale);
  assert.equal(await page.locator('img, picture, video, canvas, object, iframe, embed, script, form, image, foreignObject, use, [src], [srcset], [xlink\\:href]').count(), 0);
  assert.equal(await page.locator('svg').count(), publicLinks.length);
  assert.equal(await page.locator('.contacts a > svg[aria-hidden="true"] > path').count(), publicLinks.length);
  assert.equal(await page.locator('svg :not(path, circle, ellipse, rect)').count(), 0, 'Icons must be inline vector shapes');
  assert.deepEqual(await page.locator('[href]').evaluateAll(nodes => nodes.map(node => node.href ?? node.getAttribute('href'))),
    [url + '/resume/resume.css', ...publicLinks, ...publicLinks.slice(0, 2)]);
  const pages = page.locator('.page');
  assert.equal(await pages.count(), 2);
  const expectedPages = [];
  for (const sheet of await pages.all()) {
    assert.ok(await sheet.evaluate(element => {
      const content = element.querySelector('.content section:last-child').getBoundingClientRect();
      const footer = element.querySelector('.footer').getBoundingClientRect();
      const sheet = element.getBoundingClientRect();
      return content.bottom <= footer.top && footer.bottom <= sheet.bottom
        && element.scrollWidth <= Math.ceil(sheet.width);
    }), 'Content and footer fit on the A4 sheet');
    expectedPages.push(decode(await sheet.innerText()));
  }
  assertPublic(expectedPages.join(' '), source);
  const pdf = resolve(site, 'resume/giuseppe-casillo-' + locale + '.pdf');
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true });
  const info = poppler('pdfinfo', ['-f', '1', '-l', '2', pdf]);
  assert.match(info, /^Pages:\s+2$/m);
  assert.deepEqual([...info.matchAll(/^Page\s+(\d+) size:.*\(A4\)$/gm)].map(match => match[1]), ['1', '2']);
  const annotations = poppler('pdfinfo', ['-url', pdf]);
  const links = Array.from(annotations.matchAll(/^\s*(\d+)\s+Annotation\s+(\S+)$/gm), ([, sheet, link]) => [Number(sheet), link]);
  assert.deepEqual(links, [
    ...publicLinks.map(link => [1, link]), ...publicLinks.slice(0, 2).map(link => [2, link]),
  ], 'PDF preserves the clickable public links on their expected pages');
  const embeddedFonts = poppler('pdffonts', [pdf]);
  for (const font of ['Inter', 'JetBrainsMono']) {
    assert.match(embeddedFonts, new RegExp(font + '.*yes +yes +yes'), font + ' is embedded with Unicode mapping');
  }
  for (const [index, expected] of expectedPages.entries()) {
    const sheet = String(index + 1);
    const args = ['-f', sheet, '-l', sheet, '-nopgbrk', pdf, '-'];
    const extracted = decode(poppler('pdftotext', args));
    const raw = decode(poppler('pdftotext', ['-raw', ...args]));
    assert.ok(extracted.length > 700, 'Résumé text is extractable on page ' + sheet);
    // Raw extraction preserves line-end hyphens but may omit spaces inside lines.
    assert.equal(raw.replaceAll(' ', ''), expected.replaceAll(' ', ''), 'PDF text matches HTML on page ' + sheet);
    assertPublic(extracted, pdf + ' page ' + sheet);
  }
  assertPublic(info, 'PDF metadata');
  assert.equal(poppler('pdfimages', ['-list', pdf]).trim().split('\n').length, 2, 'PDF contains no raster images');
  console.log(locale + ': two A4 pages, embedded fonts, clickable links, extractable text and privacy checks passed');
}

async function checkDownload(page) {
  const link = page.locator('#resume-download');
  const check = async (locale, label) => {
    const filename = 'giuseppe-casillo-' + locale + '.pdf';
    assert.equal(await page.locator('html').getAttribute('lang'), locale);
    assert.equal(await link.innerText(), label);
    const box = await link.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= page.viewportSize().width);
    assert.equal(await link.getAttribute('href'), 'resume/' + filename);
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    assert.equal(download.suggestedFilename(), filename);
    assert.equal(await download.failure(), null);
    assert.deepEqual(await readFile(await download.path()), await readFile(resolve(site, 'resume', filename)));
  };
  await check('en', 'Download CV');
  await page.locator('.language').click();
  await check('it', 'Scarica il CV');
  await page.reload();
  await check('it', 'Scarica il CV');
  await page.locator('.language').click();
  await check('en', 'Download CV');
}

let browser;
try {
  browser = await chromium.launch();
  const document = await browser.newPage();
  await document.route(requestUrl => requestUrl.origin !== url, route => route.abort());
  const css = await readFile(resolve(site, 'resume/resume.css'), 'utf8');
  assertPublic(css, 'résumé stylesheet');
  const cssWithoutFonts = css.replace(/url\(\"?(?:inter|jetbrains-mono)\.woff2\"?\)/g, '');
  assert.doesNotMatch(cssWithoutFonts, /url\s*\(|@import/i, 'Résumé stylesheet can only load the local fonts');
  for (const locale of ['en', 'it']) await generate(document, locale);
  await document.close();
  for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [375, 'light'], [375, 'dark']]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, locale: 'en-US', reducedMotion: 'reduce' });
    await page.addInitScript(theme => localStorage.setItem('portfolio-theme', theme), theme);
    await page.route(requestUrl => requestUrl.origin !== url, route => route.abort());
    await page.goto(url);
    assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
    await checkDownload(page);
    console.log(width + 'px / ' + theme + ': localized downloads and language persistence passed');
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
