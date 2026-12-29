import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/**
 * В стилях нет классов, которыми никто не пользуется.
 *
 * 28.12.2026 главную переписали, а правила её прежних блоков остались в globals.css:
 * 53 класса, 112 правил, четверть файла. Мёртвое правило опасно не весом, а тем, что
 * выглядит живым: его правят, под него подстраивают соседние. Удалил компонент —
 * тест покажет классы, которые ушли вместе с ним.
 */
const ROOT = process.cwd();
const STYLES = ['globals.css', 'home-desk.css', 'home-sections.css'];

function files(dir: string, keep: (name: string) => boolean): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return files(full, keep);
    return keep(entry.name) ? [full] : [];
  });
}

/** Всё, где класс может быть назван: код сайта, статьи и эталон дизайна с его скриптами */
function sources(): string {
  const list = [
    ...files(path.join(ROOT, 'src'), (name) => /\.(tsx?|json|mdx?)$/.test(name) && !/\.test\.tsx?$/.test(name)),
    ...files(path.join(ROOT, 'content'), (name) => /\.mdx?$/.test(name)),
    ...files(path.join(ROOT, 'design'), (name) => /\.(html|js)$/.test(name)),
    path.join(ROOT, 'mdx-components.tsx'),
  ];
  return list.map((file) => fs.readFileSync(file, 'utf8')).join('\n');
}

/** Имена классов из селекторов: всё, что стоит перед «{», кроме значений свойств */
function classesOf(css: string): string[] {
  const found = new Set<string>();
  let selector = '';
  for (const char of css.replace(/\/\*[\s\S]*?\*\//g, '')) {
    if (char === '{') {
      for (const match of selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) found.add(match[1]!);
      selector = '';
    } else if (char === '}' || char === ';') {
      selector = '';
    } else {
      selector += char;
    }
  }
  return [...found];
}

describe('стили', () => {
  const code = sources();
  // Класс, собранный шаблоном (`desk__${name}`), строкой в коде не записан — узнаём его по началу
  const dynamic = [...code.matchAll(/([a-zA-Z][\w-]*(?:__|--|-))\$\{/g)].map((match) => match[1]!);

  it.each(STYLES)('%s: каждым классом кто-то пользуется', (name) => {
    const css = fs.readFileSync(path.join(ROOT, 'src/styles', name), 'utf8');
    const unused = classesOf(css).filter((cls) => {
      if (dynamic.some((prefix) => cls.startsWith(prefix))) return false;
      const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return !new RegExp(`(^|[^\\w-])${escaped}([^\\w-]|$)`).test(code);
    });
    expect(unused, `правила этих классов в ${name} можно удалить`).toEqual([]);
  });
});
