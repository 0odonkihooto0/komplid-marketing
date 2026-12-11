import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  SP_CLAUSES,
  CLAUSE_DOCS,
  clauseAnchor,
  clauseDocSlug,
  getClauseByPath,
  type SpClause,
} from './normativ-clauses';
import { getAllNormativDocs } from './normativ-data';
import { DOC_HUBS } from './doc-hubs';

/**
 * Сторож раздела «пункты СП своими словами».
 *
 * До 11.12.2026 пять страниц из семи приписывали номерам пунктов чужое
 * содержание, и ни один тест этого не видел: проверялись только слаги и ссылки.
 * Здесь каждая страница сверяется с текстом свода правил на сайте —
 * public/normativ/<slug>.html, у каждого пункта там якорь id="p-8-3-1" и номер
 * в data-n. Раздел собираются масштабировать до сотен пунктов — глазами это
 * уже не проверить.
 */

const CORPUS_DIR = path.join(process.cwd(), 'public', 'normativ');
const cache = new Map<string, string>();

function corpusHtml(slug: string): string {
  let html = cache.get(slug);
  if (html === undefined) {
    html = readFileSync(path.join(CORPUS_DIR, `${slug}.html`), 'utf8');
    cache.set(slug, html);
  }
  return html;
}

/** Пробелы схлопнуты — так же, как в тексте корпуса после очистки. */
function squash(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Текст пункта из HTML корпуса: без кнопок и номера, без ссылок на библиографию
 * [N]. Блочные теги дают пробел, строчные (ссылки, обозначения ГОСТ) просто
 * снимаются — иначе «приложения <a>Д</a>.» превратилось бы в «приложения Д .».
 */
function plainText(html: string): string {
  return squash(
    html
      .replace(/<button[\s\S]*?<\/button>/g, '')
      .replace(/<span class="cnum">[\s\S]*?<\/span>/g, '')
      .replace(/<a class="bibref"[^>]*>[\s\S]*?<\/a>/g, '')
      .replace(/<\/?(?:div|p|li|ul|ol|tr|td|th|table|thead|tbody|figure|br|h\d|section)\b[^>]*>/g, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&'),
  ).replace(/ ([.,;:)])/g, '$1');
}

interface CorpusClause {
  /** Номер из атрибута data-n */
  dataN: string;
  /** Номер, который читатель видит перед текстом пункта */
  shown: string;
  text: string;
}

/**
 * Пункт с якорем `anchor`: от его блока до следующего пункта или заголовка.
 * В блок попадают продолжения после разрыва страницы (<p class="bp">) и списки.
 */
function corpusClause(html: string, anchor: string): CorpusClause | null {
  const start = html.indexOf(`<div class="clause" id="${anchor}"`);
  if (start < 0) return null;
  const tail = html.slice(start + 1);
  const stops = ['<div class="clause"', '<div class="subsec"', '<section', '</section>', '<h2', '<h3']
    .map((marker) => tail.indexOf(marker))
    .filter((i) => i >= 0);
  const raw = html.slice(start, stops.length > 0 ? start + 1 + Math.min(...stops) : html.length);
  return {
    dataN: /data-n="([^"]*)"/.exec(raw)?.[1] ?? '',
    shown: (/<span class="cnum">([\s\S]*?)<\/span>/.exec(raw)?.[1] ?? '').replace(/<[^>]+>/g, '').trim(),
    text: plainText(raw),
  };
}

/** Тексты страницы, которые пишем сами, — пересказ, практика, документы, вопросы. */
function ownTexts(clause: SpClause): string[] {
  return [
    clause.topic,
    clause.short,
    clause.teaser,
    clause.plain,
    ...clause.practice,
    ...clause.docs.flatMap((d) => [d.name, d.basis, d.note]),
    ...clause.faq.flatMap((f) => [f.q, f.a]),
  ];
}

/**
 * Номер пункта в тексте: 8.3.1, 14.5.8. Не задевает обозначения документов
 * (48.13330.2019), даты (16.05.2023) и приложения (Б.1).
 */
const CLAUSE_NUMBER = /(?<!\d)(?<!\d\.)\d{1,2}(?:\.\d{1,2}){1,3}(?!\d)(?!\.\d)/g;

describe('пункты сводов правил сверены с корпусом', () => {
  it('разбираются только документы из корпуса, обозначение совпадает с реестром', async () => {
    const registry = await getAllNormativDocs();
    for (const [key, doc] of Object.entries(CLAUSE_DOCS)) {
      expect(existsSync(path.join(CORPUS_DIR, `${doc.slug}.html`)), `${key}: нет ${doc.slug}.html`).toBe(true);
      expect(registry.find((d) => d.slug === doc.slug)?.designation, key).toBe(doc.label);
    }
    for (const clause of SP_CLAUSES) {
      expect(CLAUSE_DOCS[clause.docKey], clause.id).toBeDefined();
    }
  });

  it('у пункта и его соседей есть якорь в тексте, и под ним стоит тот же номер', () => {
    for (const clause of SP_CLAUSES) {
      const html = corpusHtml(clauseDocSlug(clause));
      for (const number of [clause.clause, ...clause.nearby.map((q) => q.clause)]) {
        const found = corpusClause(html, clauseAnchor(number));
        expect(found, `${clause.id}: в ${clauseDocSlug(clause)} нет якоря ${clauseAnchor(number)}`).not.toBeNull();
        expect(found?.dataN, `${clause.id}: data-n у ${clauseAnchor(number)}`).toBe(number);
        expect(found?.shown, `${clause.id}: номер перед текстом ${clauseAnchor(number)}`).toBe(number);
      }
    }
  });

  it('заголовок и идентификатор называют тот же документ и номер', () => {
    for (const clause of SP_CLAUSES) {
      const label = CLAUSE_DOCS[clause.docKey]?.label;
      expect(clause.h1.startsWith(`${label}, пункт ${clause.clause} — `), clause.h1).toBe(true);
      expect(clause.id).toBe(`${clause.docKey}-${clause.clause.replace(/\./g, '-')}`);
    }
  });

  it('текст пункта процитирован дословно и по порядку', () => {
    for (const clause of SP_CLAUSES) {
      const own = corpusClause(corpusHtml(clauseDocSlug(clause)), clauseAnchor(clause.clause));
      expect(clause.text.length, clause.id).toBeGreaterThan(0);
      let from = 0;
      for (const fragment of clause.text) {
        const at = own?.text.indexOf(squash(fragment), from) ?? -1;
        expect(at, `${clause.id}: «${fragment.slice(0, 70)}…» нет в тексте п. ${clause.clause}`).toBeGreaterThanOrEqual(0);
        from = at + squash(fragment).length;
      }
    }
  });

  it('соседние пункты процитированы дословно, без повторов и без самого пункта', () => {
    for (const clause of SP_CLAUSES) {
      const html = corpusHtml(clauseDocSlug(clause));
      const numbers = clause.nearby.map((q) => q.clause);
      expect(new Set(numbers).size, clause.id).toBe(numbers.length);
      expect(numbers, clause.id).not.toContain(clause.clause);
      for (const quote of clause.nearby) {
        const found = corpusClause(html, clauseAnchor(quote.clause));
        expect(
          found?.text.includes(squash(quote.text)),
          `${clause.id}: «${quote.text.slice(0, 70)}…» нет в тексте п. ${quote.clause}`,
        ).toBe(true);
      }
    }
  });

  it('пересказ ссылается только на пункты, процитированные на странице', () => {
    // Так номер в пересказе нельзя взять «по памяти»: сначала цитата из корпуса.
    for (const clause of SP_CLAUSES) {
      const quoted = new Set([clause.clause, ...clause.nearby.map((q) => q.clause)]);
      for (const text of ownTexts(clause)) {
        for (const [number] of text.matchAll(CLAUSE_NUMBER)) {
          expect(quoted.has(number), `${clause.id}: п. ${number} не процитирован — «${text.slice(0, 80)}…»`).toBe(true);
        }
      }
    }
  });

  it('проценты в пересказе есть в цитатах — долей и оценок без источника нет', () => {
    // До 11.12.2026 на страницах стояли «~40% возвратов» без источника (CLAUDE.md §21).
    for (const clause of SP_CLAUSES) {
      const quotes = squash([...clause.text, ...clause.nearby.map((q) => q.text)].join(' '));
      for (const text of ownTexts(clause)) {
        for (const [, value] of text.matchAll(/(\d+(?:,\d+)?)\s?%/g)) {
          expect(
            new RegExp(`(?<![\\d,])${value}\\s?%`).test(quotes),
            `${clause.id}: ${value} % нет в цитатах — «${text.slice(0, 80)}…»`,
          ).toBe(true);
        }
      }
    }
  });

  it('на каждой странице не меньше пяти вопросов', () => {
    for (const clause of SP_CLAUSES) {
      expect(clause.faq.length, clause.id).toBeGreaterThanOrEqual(5);
    }
  });
});

describe('ссылки на страницы пунктов', () => {
  it('узлы документов подписывают ссылку тем же документом и номером', () => {
    for (const hub of DOC_HUBS) {
      for (const link of hub.links) {
        const [, section, doc, part] = link.href.split('/');
        if (section !== 'normativ' || !part) continue;
        const clause = getClauseByPath(doc ?? '', part);
        expect(clause, `${hub.id}: ${link.href}`).toBeDefined();
        if (clause) expect(link.label).toBe(`${CLAUSE_DOCS[clause.docKey]?.label}, п. ${clause.clause}`);
      }
    }
  });

  it('редиректы со старых адресов пунктов ведут на живые страницы и не закрывают живые', () => {
    // Редирект срабатывает раньше роута: с адресом действующей страницы он
    // сделал бы её недоступной, а с адресом снятой — увёл бы в 404.
    const config = readFileSync(path.join(process.cwd(), 'next.config.mjs'), 'utf8');
    const pairs = [...config.matchAll(/source: '\/normativ\/([^'/]+)\/([^'/]+)', destination: '([^']+)'/g)];
    expect(pairs.length).toBeGreaterThanOrEqual(7);
    for (const [, doc, part, destination] of pairs) {
      expect(getClauseByPath(doc ?? '', part ?? ''), `редирект закрывает живую страницу ${doc}/${part}`).toBeUndefined();
      const [, , toDoc, toPart] = (destination ?? '').split('/');
      if (toPart) expect(getClauseByPath(toDoc ?? '', toPart), `редирект ведёт в 404: ${destination}`).toBeDefined();
    }
  });
});
