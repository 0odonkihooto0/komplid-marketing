/**
 * Рисунки для первого экрана главной: дом на пяти этапах, предметы на столе
 * и снимки-заглушки для «Фото». Запуск: node scripts/build-desk-svg.mjs
 *
 * Кладёт готовые файлы в public/images/home/desk/. Руками их не править: дом
 * собран из повторяющихся этажей и окон, и правка одного числа здесь заменяет
 * сотню правок в файле. Их же подключает эталон (design/landing-reference.html).
 *
 * Шрифты сайта внутри <img src="*.svg"> недоступны, поэтому подписи набраны
 * системным рубленым — их две, и обе мелкие.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'home', 'desk');
const FONT = 'font-family="Onest,Arial,sans-serif" font-weight="600"';

const seq = (n) => [...Array(n).keys()];
const round = (n) => +n.toFixed(1);
const rect = (x, y, w, h, fill, rest = '') =>
  `<rect x="${round(x)}" y="${round(y)}" width="${w}" height="${h}" fill="${fill}"${rest ? ` ${rest}` : ''}/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

/* ── Дом: фасад 400×322, семь этажей по 46, боковая стена уходит вправо вверх ── */
const X = 790;
const W = 400;
const GROUND = 520;
const FLOOR = 46;
const FLOORS = 7;
const DX = 100;
const DY = -38;
const RIGHT = X + W;
const level = (k) => GROUND - k * FLOOR;
const TOP = level(FLOORS);

const man = (x, y, vest = '#e9912b') =>
  `<g transform="translate(${x} ${y})"><path d="M-6 0l2-15h8l2 15z" fill="#2b3442"/><rect x="-7" y="-28" width="14" height="15" rx="3" fill="${vest}"/><circle cy="-33" r="5" fill="#e6b794"/><path d="M-6.5-34a6.500 6 0 0 1 13 0z" fill="#fff"/></g>`;

const tree = (x, scale) =>
  `<g transform="translate(${x} 522) scale(${scale})"><ellipse cx="14" cy="0" rx="38" ry="5" opacity=".16"/><rect x="-3" y="-34" width="6" height="34" fill="#6b4a30"/><circle cy="-58" r="27" fill="#5b8b4c"/><circle cx="-15" cy="-44" r="18" fill="#679a56"/><circle cx="14" cy="-42" r="19" fill="#48753d"/></g>`;

const frontWindow = (x, y, w, lit) =>
  rect(x, y, w, 25, lit ? '#ffd98a' : 'url(#gl)') + rect(x, y + 25, w, 3, '#8f8a80') + rect(x + w / 2 - 1, y, 2, 25, '#f2efe8');

/** Лист чертежа под домом — на нём стоит макет */
const sheet =
  path('M724 500H1330l44 100H672z', '#f3efe4') +
  path('M672 600h702v9H672z', '#cfc6b2') +
  '<path d="M740 512h560M716 566h624M800 500l-24 100M960 500l-8 100M1120 500l8 100M1280 500l28 100" stroke="#b9cfe2" stroke-width="2" fill="none"/>';

// Цвет чертежа подобран так, чтобы читаться и на светлой, и на тёмной стене
const drawing =
  `<g fill="none" stroke="#3f7fc4" stroke-width="2.5" stroke-dasharray="9 7"><path d="M${X} ${GROUND}V${TOP}H${RIGHT}V${GROUND}z"/><path d="M${X} ${TOP}l${DX} ${DY}H${RIGHT + DX}L${RIGHT} ${TOP}M${RIGHT + DX} ${TOP + DY}V${GROUND + DY}L${RIGHT} ${GROUND}"/></g>` +
  `<g stroke="#3f7fc4" opacity=".55" stroke-width="1.5" fill="none">${seq(6).map((k) => `<path d="M${X} ${level(k + 1)}H${RIGHT}l${DX} ${DY}"/>`).join('')}${seq(6).map((k) => `<path d="M${X + k * 80} ${GROUND + 6}v30"/>`).join('')}</g>` +
  `<g ${FONT} font-size="17" text-anchor="middle">${seq(6).map((k) => `<circle cx="${X + k * 80}" cy="${GROUND + 52}" r="16" fill="#fff" stroke="#2b3442" stroke-width="2"/><text x="${X + k * 80}" y="${GROUND + 58}" fill="#1d2430">${k + 1}</text>`).join('')}</g>`;

const pit =
  path(`M${X - 60} ${GROUND}H${RIGHT + DX + 50}L${RIGHT + DX + 6} ${GROUND + 54}H${X - 16}z`, '#7b5b3e') +
  path(`M${X - 60} ${GROUND}L${X - 16} ${GROUND + 54}H${X + 30}L${X - 10} ${GROUND}z`, '#5e4430') +
  seq(11)
    .map((k) => {
      const x = X + k * 46;
      return `${rect(x, GROUND - 22, 12, 72, '#b9b4aa')}${rect(x + 8, GROUND - 22, 4, 72, '#8f8a80')}<path d="M${x + 3} ${GROUND - 22}v-16M${x + 9} ${GROUND - 22}v-16" stroke="#7a4a35" stroke-width="2"/>`;
    })
    .join('') +
  man(860, GROUND - 2) +
  man(1300, GROUND);

const crane =
  `<g stroke="#e9912b" fill="none" stroke-width="4"><path d="M716 ${GROUND}V86M742 ${GROUND}V86M716 96h26"/><path stroke-width="2.5" d="${seq(16).map((k) => `M${k % 2 ? 742 : 716} ${GROUND - k * 27}L${k % 2 ? 716 : 742} ${GROUND - (k + 1) * 27}`).join('')}"/><path d="M560 92H1230M729 48L590 92M729 48L1130 92M729 48V92"/><path stroke-width="2" d="M742 104H1210${seq(19).map((k) => `M${748 + k * 24} ${k % 2 ? 104 : 92}l24 ${k % 2 ? -12 : 12}`).join('')}"/></g>` +
  rect(560, 92, 66, 30, '#4a5260') +
  rect(716, 104, 30, 32, '#2b3442') +
  `<path d="M1010 104V150" stroke="#2b3442" stroke-width="2"/>${rect(972, 150, 76, 13, '#b9b4aa')}<path d="M976 150l34-20 34 20" fill="none" stroke="#2b3442" stroke-width="2"/>`;

const mixer = `<g transform="translate(560 ${GROUND + 46})"><ellipse cx="92" cy="14" rx="112" ry="7" opacity=".22"/><rect y="-14" width="190" height="11" fill="#1d2430"/><path d="M190-3v-40l-16-22h-34v62z" fill="#2b62a0"/><path d="M150-58h21l12 17h-33z" fill="#dff0fa"/><path d="M10-44l26-30 78 8 18 22-10 26-84 4z" fill="#e9ecee"/><path d="M36-74l24 60 22-2-22-56zM92-68l18 48 12-2 8-20-16-24z" fill="#e9912b"/>${[24, 56, 162].map((x) => `<circle cx="${x}" r="14" fill="#1d2430"/><circle cx="${x}" r="6" fill="#c9c5bc"/>`).join('')}</g>`;

const pallets = [1080, 1140]
  .map((x, k) => rect(x, GROUND + 18 - k * 4, 48, 30 + k * 4, '#c97f55') + rect(x, GROUND + 18 - k * 4, 48, 5, '#dd9a72') + rect(x - 3, GROUND + 48, 54, 5, '#6b4a30'))
  .join('');

const frame =
  rect(X, TOP, W, GROUND - TOP, '#2f3743') +
  path(`M${RIGHT} ${GROUND}V${TOP}l${DX} ${DY}V${GROUND + DY}z`, '#1f2630') +
  seq(3)
    .map((f) => rect(X, level(f + 1), W, FLOOR, '#c97f55') + path(`M${RIGHT} ${level(f)}v${-FLOOR}l${DX} ${DY}v${FLOOR}z`, '#9a5b3a') + seq(8).map((c) => rect(X + 13 + c * 50, level(f + 1) + 13, 24, 24, '#2f3743')).join(''))
    .join('') +
  seq(FLOORS + 1)
    .map((f) => rect(X - 6, level(f) - 4, W + 6, 9, '#c9c5bc') + path(`M${RIGHT} ${level(f) - 4}v9l${DX + 6} ${DY}v-9z`, '#9c978d'))
    .join('') +
  seq(9).map((c) => rect(X - 2 + c * 49.6, TOP, 8, GROUND - TOP, '#b9b4aa')).join('') +
  seq(3).map((c) => path(`M${RIGHT + 30 + c * 32} ${TOP - 11 - c * 12}h7v${GROUND - TOP}h-7z`, '#8d887e')).join('') +
  man(X + 70, TOP - 4) +
  man(X + 128, TOP - 4, '#3f7fae') +
  man(X + 300, TOP - 4) +
  seq(7).map((c) => `<path d="M${X + 190 + c * 9} ${TOP - 4}v-20" stroke="#7a4a35" stroke-width="2"/>`).join('');

const sideWindow = (f, c) => {
  const x = RIGHT + 14 + c * 29;
  const y = round(level(f + 1) + 11 - (14 + c * 29) * 0.38);
  return path(`M${x} ${y}l17 -6.5v24l-17 6.5z`, (f + c) % 5 === 0 ? '#f3c878' : '#6f8ea2');
};

const facade =
  rect(X, TOP - 12, W, GROUND - TOP + 12, '#f4f0e6') +
  path(`M${RIGHT} ${GROUND}V${TOP - 12}l${DX} ${DY}V${GROUND + DY}z`, '#c3bcad') +
  path(`M${X} ${TOP - 12}l${DX} ${DY}h${W}l${-DX} ${-DY}z`, '#6b7078') +
  rect(X, TOP - 12, W, 5, '#d9d2c2') +
  rect(X + 150, TOP - 12, 100, GROUND - TOP + 12, '#e9912b') +
  rect(X, GROUND - FLOOR, W, FLOOR, '#4a5260') +
  rect(X + 150, GROUND - FLOOR, 100, FLOOR, '#c87519') +
  seq(FLOORS)
    .map(
      (f) =>
        // На первом этаже два средних окна занимает подъезд
        seq(8).map((c) => (f === 0 && (c === 3 || c === 4) ? '' : frontWindow(X + 12 + c * 50, level(f + 1) + 11, c === 3 || c === 4 ? 26 : 28, (f * 5 + c * 3) % 7 === 0))).join('') +
        seq(3).map((c) => sideWindow(f, c)).join('')
    )
    .join('') +
  rect(X + 172, GROUND - 34, 56, 34, '#26303c') +
  rect(X + 199, GROUND - 34, 2, 34, '#c87519') +
  rect(X + 160, GROUND - 40, 80, 7, '#2b3442');

const scaffold =
  rect(X + 250, TOP - 12, 150, FLOOR * 4 + 12, '#e8c96a', 'opacity=".92"') +
  `<g stroke="#4a5260" stroke-width="3" fill="none">${seq(5).map((c) => `<path d="M${X + 252 + c * 38} ${GROUND}V${TOP - 20}"/>`).join('')}${seq(8).map((f) => `<path d="M${X + 246} ${level(f) - 6}h162"/>`).join('')}<path stroke-width="1.5" d="${seq(7).map((f) => `M${X + 252} ${level(f) - 6}l76 ${-FLOOR}l76 ${FLOOR}`).join('')}"/></g>` +
  man(X + 290, level(4) - 8) +
  man(X + 360, level(3) - 8, '#3f7fae') +
  man(X + 312, level(6) - 8);

const lawn = path('M736 508H1322l36 84H690z', '#8fa765');
const yard =
  path(`M${X + 150} ${GROUND}h100l90 90h-280z`, '#cfc8ba') +
  tree(700, 1.05) +
  tree(1350, 1.15) +
  `<g transform="translate(1180 ${GROUND + 34})"><ellipse cx="52" cy="10" rx="64" ry="6" opacity=".2"/><path d="M0 0c0-12 10-14 18-15l14-15h36l18 15c14 2 18 6 18 15z" fill="#b3372b"/><path d="M26-16l10-10h13v10zM53-26h13l11 10H53z" fill="#dff0fa"/><circle cx="24" r="10" fill="#1d2430"/><circle cx="80" r="10" fill="#1d2430"/><circle cx="24" r="4" fill="#c9c5bc"/><circle cx="80" r="4" fill="#c9c5bc"/></g>`;
const tenants = man(1010, GROUND + 24, '#7a5bc4') + man(1036, GROUND + 28, '#c4552b');

const GLASS =
  '<defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9cfe3"/><stop offset="1" stop-color="#5d8aa6"/></linearGradient></defs>';
const HOUSE = [
  sheet + drawing,
  sheet + pit + crane + mixer,
  sheet + frame + crane + mixer + pallets,
  GLASS + sheet + facade + scaffold,
  GLASS + sheet + lawn + yard + facade + tenants,
];

/* ── Предметы на столе ── */
const keyboard = (() => {
  const keys = seq(3).flatMap((row) =>
    seq(14).map((col) => {
      const y = 5 + row * 10;
      const left = 17 - y * 0.36;
      const step = (296 + y * 0.72) / 14;
      return rect(left + col * step, y, round(step - 3), 7.5, '#f4f3ef', 'rx="1.5"');
    })
  );
  return `<path d="M16 0h298l16 40a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6z" fill="#20242a"/>${keys.join('')}${rect(92, 35, 146, 7, '#f4f3ef', 'rx="1.5"')}`;
})();

const binders = [
  ['#e9912b', 'Сметы'],
  ['#2b3a4a', 'Журналы'],
  ['#7a5bc4', 'Акты'],
]
  .map(
    ([color, label], i) =>
      `<g transform="translate(${i * 37} 0)"><rect width="34" height="84" rx="2" fill="${color}"/><rect x="7" y="9" width="20" height="52" rx="1" fill="#fffefa"/><text transform="translate(20.500 35) rotate(-90)" text-anchor="middle" ${FONT} font-size="10" fill="#1d2126">${label}</text><circle cx="17" cy="72" r="5" fill="none" stroke="#fff" stroke-width="2.5"/></g>`
  )
  .join('');

const helmet =
  '<path d="M12 60C12 26 34 6 60 6s48 20 48 54z" fill="#fbfaf7" stroke="#a89f8c" stroke-width="2"/><path d="M50 8c0-5 20-5 20 0l3 46H47z" fill="#e4e1d9"/><path d="M4 60h112a4 4 0 0 1 4 4c0 5-8 6-14 6H14C8 70 0 69 0 64a4 4 0 0 1 4-4z" fill="#efece4" stroke="#a89f8c" stroke-width="2"/><path d="M50 38l8 8 16-17" fill="none" stroke="#e9912b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
const mug =
  '<path d="M52 16h8a12 12 0 0 1 0 28h-9" fill="none" stroke="#d97f1c" stroke-width="7"/><path d="M2 6h52l-3 54a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6z" fill="#f0982a"/><ellipse cx="28" cy="6" rx="26" ry="5" fill="#3b2313"/><path d="M14 36l10 10 17-20" fill="none" stroke="#20242a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
const pencil =
  '<path d="M14 5l100-5 1 9-100 6z" fill="#f0982a"/><path d="M14 5L0 13l15 2z" fill="#f0d9b8"/><path d="M4 10.5L0 13l5 .8z" fill="#20242a"/>';
const mouse = '<ellipse cx="17" cy="14" rx="17" ry="12" fill="#f4f3ef"/><path d="M17 2v9" stroke="#b9bec4" stroke-width="2"/>';

/* ── «Снимки» в модуле «Фото»: кровля и фасад, рисованные ── */
const photo = ([sky, body, isFacade]) =>
  rect(0, 0, 200, 130, sky) +
  '<circle cx="160" cy="28" r="12" fill="#fff" opacity=".7"/>' +
  (isFacade
    ? `<path d="M20 130V34h110v96z" fill="${body}"/><path d="M130 34l50 16v80h-50z" opacity=".25"/>${seq(3).flatMap((r) => seq(3).map((c) => rect(32 + c * 32, 46 + r * 28, 20, 16, '#dfeaf2'))).join('')}`
    : `<path d="M0 78l200-22v74H0z" fill="${body}"/><path d="M0 98l200-26M0 116l200-32" stroke="#000" opacity=".28" stroke-width="2"/><rect x="118" y="62" width="44" height="13" rx="6" fill="#e89a3c"/>`);
const PHOTOS = [
  ['#a9c4d6', '#4d545e', false],
  ['#c9d6dd', '#d8c7a4', true],
  ['#b6cbd8', '#5e646d', false],
  ['#d5dfe4', '#e3d9c4', true],
  ['#9fb9ca', '#585f68', false],
  ['#c2d1d9', '#cdbd9b', true],
];

const FILES = {
  ...Object.fromEntries(HOUSE.map((body, i) => [`house-${i + 1}`, ['540 30 900 582', body]])),
  ...Object.fromEntries(PHOTOS.map((p, i) => [`photo-${i + 1}`, ['0 0 200 130', photo(p)]])),
  keyboard: ['0 0 330 46', keyboard],
  binders: ['0 0 108 84', binders],
  helmet: ['-1 0 122 76', helmet],
  mug: ['0 0 76 66', mug],
  pencil: ['0 0 116 16', pencil],
  mouse: ['0 0 34 26', mouse],
};

mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [name, [viewBox, body]] of Object.entries(FILES)) {
  const [, , width, height] = viewBox.split(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}">${body}</svg>\n`;
  writeFileSync(join(OUT, `${name}.svg`), svg);
  total += svg.length;
}
console.log(`${Object.keys(FILES).length} рисунков, ${Math.round(total / 1024)} КБ`);
