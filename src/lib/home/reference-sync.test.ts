import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import deskJson from './desk-data.json';
import sectionsJson from './sections-data.json';
import { HOME_COPY } from './data';

const read = (file: string) => readFileSync(path.join(process.cwd(), file), 'utf8');

/** Достаёт JSON из файла вида «window.ИМЯ = {...};» */
function assigned(file: string, name: string): unknown {
  const source = read(file);
  const start = source.indexOf(`window.${name} = `);
  expect(start, `${file}: нет присваивания window.${name}`).toBeGreaterThan(-1);
  return JSON.parse(source.slice(start + `window.${name} = `.length).trim().replace(/;$/, ''));
}

/**
 * Эталон дизайна и сайт показывают одни данные. Источник — JSON в этой папке;
 * файлы эталона собирает scripts/build-reference-data.mjs. Упал тест — запусти скрипт.
 */
describe('данные эталона дизайна', () => {
  it('первый экран и запись смены', () => {
    expect(assigned('design/home-desk-data.js', 'KOMPLID_DESK')).toEqual(deskJson);
  });

  it('блоки под первым экраном', () => {
    expect(assigned('design/home-sections-data.js', 'KOMPLID_HOME')).toEqual(sectionsJson);
  });

  it('заголовки и абзацы первых двух блоков стоят в эталоне теми же словами', () => {
    const html = read('design/landing-reference.html').replace(/&nbsp;/g, ' ');
    for (const text of [HOME_COPY.title, HOME_COPY.lead, HOME_COPY.sit, HOME_COPY.back, HOME_COPY.recordTitle, HOME_COPY.recordLead, HOME_COPY.example]) {
      expect(html, text).toContain(text);
    }
  });
});
