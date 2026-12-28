/**
 * node scripts/build-reference-data.mjs — собирает данные для эталона дизайна.
 *
 * Источник один: src/lib/home/desk-data.json и sections-data.json — их читает сайт.
 * Эталон (design/landing-reference.html) открывают с диска, а fetch() оттуда запрещён,
 * поэтому ему нужны те же данные обычным скриптом: design/home-desk-data.js
 * и design/home-sections-data.js. Править руками их нельзя — тест
 * src/lib/home/reference-sync.test.ts упадёт, если они разойдутся с JSON.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const FILES = [
  ['src/lib/home/desk-data.json', 'design/home-desk-data.js', 'KOMPLID_DESK', 'первый экран «Вся стройка на одном столе» и блок «Записали один раз, увидели все»'],
  ['src/lib/home/sections-data.json', 'design/home-sections-data.js', 'KOMPLID_HOME', 'блоки главной под первым экраном'],
];

for (const [from, to, name, about] of FILES) {
  const json = JSON.stringify(JSON.parse(readFileSync(from, 'utf8')), null, 1);
  writeFileSync(
    to,
    `/*\n * Данные эталона: ${about}.\n * СОБРАНО из ${from} — не править руками: node scripts/build-reference-data.mjs\n *\n * Объект, люди, суммы и номера на экранах вымышлены — это пример, а не снимок.\n * Что заявлять можно, а что нет — docs/memory/app-feature-reality.md и roles-reality.md.\n */\nwindow.${name} = ${json};\n`,
  );
  console.log(`${to} ← ${from}`);
}
