// Кадры приложения для первого экрана сайта. Источник — тестовый стенд (:3100),
// демо-объект «ЖК „Северный“». Данные стенда не меняются: формы заполняются,
// но не отправляются. Служебные строки стенда («[проверка …]», «СТЕНД-досев»)
// скрываются перед снимком — это мусор проверок, а не часть продукта.
//
// node capture.cjs <папка> [light|dark|both] [имя-кадра …]
const path = require('node:path');
const fs = require('node:fs');
const APP = 'C:/Komplid2copy/stroydocs';
const { chromium } = require(path.join(APP, 'node_modules/@playwright/test'));

const out = process.argv[2];
const themeArg = process.argv[3] || 'both';
const only = process.argv.slice(4);
fs.mkdirSync(out, { recursive: true });

const BASE = 'http://localhost:3100';
const manifest = JSON.parse(
  fs.readFileSync(path.join(APP, 'tests/click-run/.auth/stand-manifest.json'), 'utf8')
);
const idOf = (v) => (typeof v === 'string' ? v : v && (v.id || v.entityId));
const K = manifest.kinds || {};
const objectId = manifest.northId;
const ks2Id = idOf(K.ks2_act);

const WEB = { width: 940, height: 1500 };
const PHONE = { width: 390, height: 760 };

/** Скрыть служебные строки стенда: наименьший «строчный» предок узла с меткой. */
async function hideStandNoise(page) {
  await page.evaluate(() => {
    const marks = ['[проверка', 'СТЕНД-досев', '(СТЕНД'];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walker.nextNode()) {
      const t = walker.currentNode.nodeValue || '';
      if (marks.some((m) => t.includes(m))) hits.push(walker.currentNode.parentElement);
    }
    for (const el of hits) {
      const row = el.closest('tr, [role="row"], li, button, a, [data-row]');
      if (row && row !== document.body) row.style.display = 'none';
    }
  });
}

/** Клип по содержимому: от левого края рабочей области, от заголовка вниз. */
async function contentClip(page, frame) {
  const box = await page.evaluate(
    ({ xText, yText }) => {
      const main = document.querySelector('main') || document.body;
      const pick = (text, sel) =>
        Array.from(main.querySelectorAll(sel)).find((e) =>
          (e.textContent || '').trim().startsWith(text)
        );
      const xEl = pick(xText, 'h1, h2');
      const yEl = pick(yText, 'h1, h2, h3, [role="tab"]') || xEl;
      return {
        left: (xEl || main).getBoundingClientRect().left,
        top: (yEl || main).getBoundingClientRect().top,
        vw: window.innerWidth,
      };
    },
    { xText: frame.xAnchor, yText: frame.yAnchor || frame.xAnchor }
  );
  const x = Math.max(0, Math.round(box.left - 26 - (frame.sidebar ?? 112)));
  return {
    x,
    y: Math.max(0, Math.round(box.top - (frame.above ?? 22))),
    width: Math.min(frame.width || 1090, box.vw - x - 6),
    height: frame.height || 560,
  };
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    document.documentElement.classList.toggle('dark', t === 'dark');
  }, theme);
}

const FRAMES = [
  // ── веб ──
  {
    name: 'web-aosr',
    role: 'director',
    view: WEB,
    url: `/objects/${objectId}/id/documents`,
    async prepare(page) {
      // На узком окне кнопки вида спрятаны за выпадающий список, но в разметке
      // остаются — нажимаем кнопку напрямую, состояние экрана то же самое
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(
          (e) => (e.textContent || '').trim() === 'Карточки'
        );
        if (btn) btn.click();
      });
      await page.waitForTimeout(900);
    },
    async after(page) {
      // Счётчик строк под карточками считает и скрытые служебные строки стенда
      await page.evaluate(() => {
        const all = Array.from(document.querySelectorAll('div, span, p'));
        const el = all.find((e) => e.children.length === 0 && /строк из/.test(e.textContent || ''));
        if (el && el.parentElement) el.parentElement.style.visibility = 'hidden';
      });
    },
    xAnchor: 'ИД',
    above: 18,
  },
  {
    name: 'web-ks2',
    role: 'director',
    view: WEB,
    url: `/go/ks2_act/${ks2Id}`,
    xAnchor: 'Акт КС-2',
    yAnchor: 'Позиции акта',
    above: 26,
  },
  // ── телефон ──
  {
    name: 'phone-entry',
    role: 'foreman',
    view: PHONE,
    mobile: true,
    url: `/objects/${objectId}/journals/shift?date=2026-09-17`,
    async prepare(page) {
      await page.getByRole('button', { name: /Добавить запись/ }).first().click();
      await page.waitForTimeout(600);
      const work = page.getByPlaceholder(/Устройство монолитной/).first();
      await work.fill('Наплавляемое покрытие в два слоя');
      const dlg = page.locator('[role="dialog"]').first();
      const inputs = dlg.locator('input');
      // Объём и единица — второе и третье поля формы
      await inputs.nth(1).fill('460').catch(() => {});
      await inputs.nth(2).fill('м2').catch(() => {});
      await page.keyboard.press('Tab').catch(() => {});
      await page.evaluate(() => document.activeElement && document.activeElement.blur());
    },
  },
  {
    name: 'phone-ks2',
    role: 'director',
    view: PHONE,
    mobile: true,
    url: `/go/ks2_act/${ks2Id}`,
  },
  {
    name: 'phone-aosr',
    role: 'director',
    view: PHONE,
    mobile: true,
    url: `/objects/${objectId}/id/documents`,
  },
];

(async () => {
  const themes = themeArg === 'both' ? ['light', 'dark'] : [themeArg];
  const browser = await chromium.launch();
  for (const frame of FRAMES) {
    if (only.length && !only.includes(frame.name)) continue;
    for (const theme of themes) {
      const ctx = await browser.newContext({
        baseURL: BASE,
        storageState: path.join(APP, `tests/click-run/.auth/${frame.role}.json`),
        viewport: frame.view,
        colorScheme: theme,
        locale: 'ru-RU',
        deviceScaleFactor: 2,
        ...(frame.mobile ? { isMobile: true, hasTouch: true } : {}),
      });
      await ctx.addInitScript((t) => {
        try {
          localStorage.setItem('theme', t);
        } catch {}
      }, theme);
      const page = await ctx.newPage();
      try {
        await page.goto(frame.url, { waitUntil: 'networkidle', timeout: 45000 });
        await setTheme(page, theme);
        if (frame.prepare) await frame.prepare(page);
        await setTheme(page, theme);
        await hideStandNoise(page);
        await page.waitForTimeout(700);
        const file = path.join(out, `${frame.name}-${theme}.png`);
        if (frame.after) await frame.after(page);
        const clip = frame.mobile ? null : await contentClip(page, frame);
        await page.screenshot({ path: file, ...(clip ? { clip } : {}) });
        console.log('снят', path.basename(file), page.url().replace(BASE, '').slice(0, 90));
      } catch (e) {
        console.log('НЕ СНЯТО', frame.name, theme, String(e).slice(0, 200));
      }
      await ctx.close();
    }
  }
  await browser.close();
})();
