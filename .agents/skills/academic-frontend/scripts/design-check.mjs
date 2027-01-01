// Render the production build on a separate port. Leave the user's preview running.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const args = process.argv.slice(2);
const visual = args.includes('--visual');
const out = join('tmp/design-review', visual ? 'visual' : '');
// Only the previously recorded absent illustrations may be reported separately.
const archive = JSON.parse(readFileSync(new URL('./missing-article-images.json', import.meta.url)));
const missing = new Set(Object.entries(archive).flatMap(([slug, files]) =>
  files.map(file => file.startsWith('/') ? file : '/images/' + slug + '/' + file)));
const dest = mkdtempSync(join(tmpdir(), 'academic-site-'));
const report = { layouts: [], screenshots: [], failures: [], articleMedia: [] };
mkdirSync(out, { recursive: true });

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const port = probe.address().port;
await new Promise(resolve => probe.close(resolve));
const base = 'http://127.0.0.1:' + port;
const server = spawn('bundle', ['exec', 'jekyll', 'serve', '--no-watch', '--host', '127.0.0.1',
  '--port', String(port), '--destination', dest], { env: {
    PAGES_REPO_NWO: 'zhourui9813/zhourui9813.github.io', ...process.env, JEKYLL_ENV: 'production'
  } });
let log = '';
server.stdout.on('data', data => log += data);
server.stderr.on('data', data => log += data);
server.on('error', error => log += error.message);

async function start() {
  for (let i = 0; i < 240 && server.exitCode === null && server.pid; i++) {
    if (await fetch(base).then(r => r.ok, () => false)) return;
    await delay(250);
  }
  throw Error('Jekyll failed to start. Check bundle install.\n' + log);
}

async function shot(page, name) {
  const file = name + '.png';
  await page.screenshot({ path: join(out, file), animations: 'disabled' });
  report.screenshots.push(file);
}

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await Promise.all(document.getAnimations()
      .filter(a => a.effect?.getComputedTiming().endTime < 1800)
      .map(a => a.finished.catch(() => {})));
  });
}

async function checkPortraitAlignment(page, label) {
  const offset = await page.evaluate(() => {
    const profile = document.querySelector('.profile_box');
    if (!profile) return 0;
    const photo = profile.querySelector('.author__avatar img').getBoundingClientRect();
    // The link can fill the whole column even when the letters sit at its left edge.
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.site-name'));
    const name = range.getBoundingClientRect();
    const centered = photo.left + (photo.width - name.width) / 2;
    return name.left - Math.max(centered, profile.getBoundingClientRect().left);
  });
  if (Math.abs(offset) >= 1) report.failures.push(label + ' navigation name offset from portrait by ' + offset + 'px');
}

async function layout(page, route, width, height, zoom = false) {
  const label = (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')) +
    '-' + width + (zoom ? '-200pct' : height < 700 ? '-short' : '');
  await page.setViewportSize({ width, height });
  const response = await page.goto(base + route);
  if (!response.ok()) throw Error(label + ' HTTP ' + response.status());
  if (zoom) await page.evaluate(() => document.documentElement.style.fontSize = '187.5%');
  await settle(page);
  const result = await page.evaluate(() => {
    const errors = [];
    const check = (ok, message) => { if (!ok) errors.push(message); };
    const one = s => document.querySelector(s);
    const all = s => [...document.querySelectorAll(s)];
    const box = el => el.getBoundingClientRect();
    const shown = el => el && box(el).width > 0 && box(el).height > 0;
    const inside = el => shown(el) && box(el).left >= -1 && box(el).right <= innerWidth + 1;
    const aligned = (a, b) => Math.abs(box(a).left - box(b).left) < 1;
    check(document.documentElement.scrollWidth <= innerWidth + 1, 'horizontal overflow');
    const toggle = one('.menu-toggle'), links = all('#site-links a'), brand = one('.site-name');
    const compact = shown(toggle), profile = one('.profile_box'), page = one('.page');
    check(inside(brand) && links.length && (compact ? inside(toggle) && links.every(a => !shown(a)) :
      links.every(inside)), 'navigation overflow or inaccessible links');
    if (profile) {
      const photo = one('.author__avatar img'), info = one('.author__bio');
      const contacts = all('.profile-links a');
      check([photo, info, one('.author__name'), ...contacts].every(inside), 'profile visibility');
      check(Math.abs(box(photo).width / box(photo).height - photo.naturalWidth / photo.naturalHeight) < .01,
        'portrait cropped');
      check(contacts.slice(0, 4).map(a => a.textContent.trim()).join('|') ===
        'Email|CV|Google Scholar|GitHub', 'contact order');
      const row = one('.profile-links'), icons = all('.profile-links i');
      if (getComputedStyle(row).display === 'grid') {
        const rows = new Map();
        for (const link of contacts) {
          const y = Math.round(box(link).top);
          if (!rows.has(y)) rows.set(y, []);
          rows.get(y).push(link);
        }
        const order = [...rows.keys()].sort((a, b) => a - b).map(y =>
          rows.get(y).sort((a, b) => box(a).left - box(b).left).map(a => a.textContent.trim()).join('|'));
        check(order.join('/') === 'Email|CV/GitHub|Twitter/LinkedIn|YouTube/Google Scholar',
          'compact contacts must fill three pairs before Google Scholar');
      }
      check(icons.length === contacts.length && icons.every(i => shown(i) &&
        Math.abs(box(i).width - box(i).height) < 1 && Math.abs(box(i).width - box(icons[0]).width) < 1),
        'inconsistent contact icon sizes');
      const besidePortrait = box(row).left >= box(photo).right;
      const rule = getComputedStyle(row, '::before');
      check(parseFloat(rule.borderTopWidth) > 0 &&
        Math.abs(box(row).left + parseFloat(rule.left) - box(besidePortrait ? info : profile).left) < 1 &&
        Math.abs(box(row).right - parseFloat(rule.right) - box(besidePortrait ? icons.at(-1) : profile).right) < 1,
        'contact divider misaligned');
      if (box(profile).right <= box(page).left) {
        check(aligned(links[0], page), 'navigation and content misaligned');
        check(getComputedStyle(one('.sidebar')).position === 'sticky', 'sidebar scrolls away');
        check(box(photo).bottom <= box(one('.author__name')).top, 'portrait overlaps name');
        check(box(profile).bottom <= innerHeight && contacts.every(el => box(el).bottom <= innerHeight),
          'sticky profile cuts off contacts');
      } else {
        check(getComputedStyle(one('.sidebar')).position !== 'sticky', 'stacked profile covers content');
        check(contacts.every(a => box(a).width >= 48 && box(a).height >= 48), 'small contact tap target');
      }
    }
    if (one('#about-me')) {
      check(all('h1').length === 1, 'missing or duplicate page title');
      const focus = one('.research-focus');
      if (focus.classList.contains('has-compact-art')) {
        const card = box(focus);
        const artWidth = parseFloat(getComputedStyle(focus).backgroundSize);
        const range = document.createRange();
        range.selectNodeContents(focus);
        check([...range.getClientRects()].every(r => r.bottom <= card.bottom - artWidth * 2 / 3 ||
          r.right <= card.right - artWidth), 'research illustration overlaps text');
        focus.classList.remove('has-compact-art');
        check(box(focus).height === card.height, 'illustration adds lines to introduction');
        focus.classList.add('has-compact-art');
      }
      for (const h of all('.page__content > section > h2')) check(aligned(h, page), h.innerText + ' margin');
      for (const el of all('.page__content p, .page__content li, h2, h3, .links, .authors, .profile-links')) {
        check(el.scrollWidth <= el.clientWidth + 1, 'overflow near ' + el.innerText.slice(0, 45));
      }
      for (const row of all('.paper-box')) {
        const img = row.querySelector('img');
        check(inside(img) && box(img).right <= box(page).right + 1, 'preview outside column');
        check(row.querySelector('.authors') && row.querySelector('.links a'), 'incomplete publication');
        if (row.classList.contains('publication')) {
          const title = row.querySelector('h3');
          check(row.querySelector('.venue .conference'), 'missing conference label');
          if (box(title).left > box(img).right) {
            check(Math.abs(box(title).top - box(img).top) < 1, 'paper title and demo misaligned');
          }
        }
      }
      check(!performance.getEntriesByType('resource').some(r => /\.gif$/i.test(r.name)),
        'GIF requested with reduced motion');
    }
    return { errors, compact };
  });
  for (const error of result.errors) report.failures.push(label + ' ' + error);
  await checkPortraitAlignment(page, label);
  report.layouts.push({ route, width, height, zoom, compact: result.compact });
  await shot(page, label);
}

async function profileScroll(page) {
  const bar = page.locator('.sidebar');
  const start = await bar.boundingBox();
  for (const id of ['publications', 'honors']) {
    await page.locator('#site-links a[href$="#' + id + '"]').click();
    await settle(page);
    const end = await bar.boundingBox();
    if (Math.abs(start.y - end.y) > 1 || end.y + end.height > page.viewportSize().height ||
        !await page.evaluate(() => window.scrollY > 0)) {
      report.failures.push('profile moved or clipped at #' + id);
    }
    await shot(page, id + '-1280-short');
  }
  // Intermediate text zoom keeps the two-column layout. Labels still need to fit.
  await page.evaluate(() => {
    const root = document.documentElement;
    root.style.fontSize = parseFloat(getComputedStyle(root).fontSize) * 1.25 + 'px';
  });
  await settle(page);
  const labelsFit = await page.locator('.profile-links span').evaluateAll(labels =>
    labels.every(span => span.offsetHeight <= parseFloat(getComputedStyle(span).lineHeight) + 1));
  if (!labelsFit) report.failures.push('profile label wraps at 125% text size');
  await checkPortraitAlignment(page, 'profile-1280-short-125pct');
  await shot(page, 'profile-1280-short-125pct');
}

async function previews(browser, hasTouch) {
  const page = await browser.newPage({
    reducedMotion: 'no-preference', hasTouch, serviceWorkers: 'block',
    viewport: hasTouch ? { width: 390, height: 844 } : { width: 1280, height: 720 }
  });
  page.setDefaultTimeout(6000);
  const gifs = [];
  page.on('request', r => { if (r.url().endsWith('.gif')) gifs.push(r.url()); });
  page.on('pageerror', e => report.failures.push(e.message));
  await page.route('**/*', r => r.request().url().startsWith(base + '/') ? r.continue() : r.abort());
  await page.goto(base + '/#publications');
  await settle(page);
  const buttons = page.locator('.demo-toggle');
  const first = buttons.first();
  const expectPlaying = index => page.waitForFunction(index => {
    const images = [...document.querySelectorAll('.paper-box-image img')];
    return images[0].complete && images[0].naturalWidth &&
      images.every((image, i) => i === index ? image.complete && image.naturalWidth &&
        image.currentSrc.endsWith('.gif') : !image.currentSrc.endsWith('.gif'));
  }, index);
  await expectPlaying(-1);
  if (gifs.length) report.failures.push('GIF requested before interaction');
  if (hasTouch) {
    await first.tap();
    await expectPlaying(0);
    await shot(page, 'demo-touch-390');
    await first.tap();
  } else {
    await first.hover();
    await expectPlaying(0);
    await shot(page, 'demo-hover-1280');
    await buttons.nth(1).hover();
    await expectPlaying(1);
    await page.mouse.move(0, 0);
  }
  await expectPlaying(-1);
  await page.close();
}

async function interactions(browser, width) {
  const touch = width === 390;
  const page = await browser.newPage({
    viewport: { width, height: touch ? 844 : 960 }, hasTouch: touch,
    reducedMotion: width === 768 ? 'reduce' : 'no-preference'
  });
  page.setDefaultTimeout(6000);
  page.on('pageerror', error => report.failures.push(error.message));
  const videos = [];
  page.on('request', request => {
    if (request.url().endsWith('.mp4')) videos.push(request.url());
  });
  // Capture the copy payload without overwriting the user's clipboard.
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async text => { window.copied = text; } }
  }));
  await page.goto(base);
  await settle(page);
  const robot = page.locator('.g1');
  if (touch) await robot.tap();
  else await robot.click();
  await page.waitForSelector('.g1.happy');
  await settle(page);
  await shot(page, 'robot-' + width);
  if (!touch) {
    for (const [name, selector] of [['news', '.news-list a'], ['contact', '.profile-links a']]) {
      const link = page.locator(selector).first();
      if (width === 768) {
        await page.keyboard.press('Tab');
        await link.focus();
      } else await link.hover();
      const preview = page.locator('#link-preview');
      await preview.waitFor();
      if (name === 'news') await preview.locator('img').evaluate(img => img.decode());
      await settle(page);
      await shot(page, name + '-' + width);
      await page.keyboard.press('Escape');
      await preview.waitFor({ state: 'hidden' });
    }
  }
  if (videos.length) report.failures.push('Video requested before opening player');
  await page.mouse.move(0, 0);
  await page.locator('#publications').evaluate(el => el.scrollIntoView());
  await settle(page);
  const buttons = page.locator('.publication .demo-expand');
  if (await buttons.count() !== await page.locator('.publication').count()) {
    report.failures.push('missing paper video control');
  }
  const dialog = page.locator('.paper-dialog');
  for (let index = 0; index < (width === 1440 ? await buttons.count() : 1); index++) {
    const button = buttons.nth(index);
    if (touch) await button.tap();
    else await button.press('Enter');
    await page.waitForFunction(() => document.querySelector('.paper-dialog video').currentTime > 0.4);
    if (!await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.querySelector('textarea').hidden)) {
      report.failures.push('player overflow or unexpected citation field ' + width);
    }
    if (!index) await shot(page, 'player-' + width);
    await dialog.locator('.copy-citation').click();
    const id = await page.locator('.publication .link-arxiv').nth(index).evaluate(a => a.pathname.split('/').pop());
    if (!await page.evaluate(id => window.copied?.includes(id), id)) report.failures.push('wrong citation ' + id);
    if (!index) await shot(page, 'copied-' + width);
    if (touch) await dialog.locator('.player-close').tap();
    else await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    if (!await page.evaluate(() => !document.querySelector('video').hasAttribute('src'))) {
      report.failures.push('closed player still has a video');
    }
  }
  await page.close();
}

async function chapters(page, width) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
  await page.goto(base);
  await settle(page);
  const toggle = page.locator('.menu-toggle');
  if (await toggle.isVisible()) {
    await toggle.press('Enter');
    await shot(page, 'menu-' + width);
    await page.keyboard.press('Tab');
    if (!await page.locator('#site-links a:focus').count()) throw Error('keyboard cannot enter menu');
    await page.keyboard.press('Escape');
    if (!await toggle.evaluate(el => el === document.activeElement && el.getAttribute('aria-expanded') === 'false')) {
      throw Error('menu did not close and return focus');
    }
  }
  for (const link of await page.locator('#site-links a').all()) {
    const id = await link.evaluate(a => a.hash.slice(1));
    if (await toggle.isVisible()) await toggle.press('Space');
    await link.click();
    await page.waitForFunction(id => {
      const el = document.getElementById(id);
      const r = (el?.querySelector('h2') || el)?.getBoundingClientRect();
      const current = document.querySelectorAll('#site-links a[aria-current]');
      return r && r.top >= document.querySelector('.masthead').getBoundingClientRect().bottom - 2 &&
        r.top < innerHeight && current.length === 1 && current[0].hash === '#' + id &&
        document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false';
    }, id).catch(() => report.failures.push(width + ' navigation to #' + id));
    await settle(page);
    if (id !== 'about-me') await shot(page, id + '-' + width);
  }
  const demo = page.locator('.demo-toggle').first();
  await demo.press('Enter');
  await page.waitForFunction(() => {
    const img = document.querySelector('.paper-box-image img');
    return img.complete && img.naturalWidth && img.currentSrc.endsWith('.gif');
  });
  await demo.press('Space');
  await page.waitForFunction(() => document.querySelector('.paper-box-image img').currentSrc.endsWith('.webp'));
}

let browser;
try {
  await start();
  for (const doc of ['AGENTS.md', 'AGENTS.html', 'DESIGN.md', 'DESIGN.html']) {
    if (existsSync(join(dest, doc))) report.failures.push('Published internal file: ' + doc);
  }
  const routes = new Set(['/', ...args.filter(s => s.startsWith('/'))]);
  if (!visual) for (const file of readdirSync(dest, { recursive: true })) {
    if (file.endsWith('/index.html') && readFileSync(join(dest, file), 'utf8').includes('id="main"')) {
      routes.add('/' + file.slice(0, -10));
    }
  }
  browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' });
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' });
  page.setDefaultTimeout(6000);
  await page.route('**/*', r => r.request().url().startsWith(base + '/') ? r.continue() : r.abort());
  page.on('pageerror', e => report.failures.push(e.message));
  page.on('response', r => {
    if (r.status() < 400) return;
    const file = new URL(r.url()).pathname;
    if (r.status() === 404 && missing.has(file) && new URL(page.url()).pathname !== '/') {
      if (!report.articleMedia.includes(file)) report.articleMedia.push(file);
    } else report.failures.push(r.status() + ' ' + file);
  });
  for (const route of routes) {
    const widths = visual || route === '/' ? [320,390,599,600,767,768,840,924,925,926,1024,1180,1279,1280,1440] : [390,768,1440];
    for (const width of widths) await layout(page, route, width, width < 600 ? 844 : 960);
  }
  for (const width of [320,390,768,925,1440]) await layout(page, '/', width, 960, true);
  await layout(page, '/', 1280, 625);
  await profileScroll(page);
  for (const width of [390,768,1440]) await chapters(page, width);
  await previews(browser, false);
  await previews(browser, true);
  for (const width of [390, 768, 1440]) await interactions(browser, width);
  const plain = await browser.newPage({
    javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 390, height: 844 }
  });
  await plain.goto(base);
  await plain.locator('#site-links a[href$="#publications"]').click();
  await plain.waitForURL(base + '/#publications');
  const title = await plain.locator('#publications h2').boundingBox();
  const header = await plain.locator('.masthead').boundingBox();
  if (!title || title.y < Math.max(0, header.y + header.height) || title.y >= 844) {
    report.failures.push('navigation obscures heading without JavaScript');
  }
  await shot(plain, 'no-script-390');
  await plain.close();
  const article = [...routes].find(route => route !== '/');
  if (article) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + article);
    await page.locator('.menu-toggle').click();
    await page.locator('#site-links a[href$="#publications"]').click();
    await page.waitForURL(base + '/#publications');
    await settle(page);
    await shot(page, 'from-article-390');
  }
} catch (error) {
  report.failures.push(String(error.stack || error));
} finally {
  await browser?.close();
  if (server.pid && server.exitCode === null) {
    const stopped = once(server, 'exit');
    server.kill('SIGTERM');
    await stopped;
  }
  rmSync(dest, { recursive:true, force:true });
  writeFileSync(join(out, 'report.json'), JSON.stringify(report,null,2) + '\n');
  console.log(report.layouts.length, 'layouts,', report.screenshots.length, 'screenshots,',
    report.failures.length, 'errors,', report.articleMedia.length, 'missing article images.', out);
  if (report.failures.length) {
    console.error(report.failures.join('\n'));
    process.exitCode = 1;
  }
}
