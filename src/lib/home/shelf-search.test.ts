import { describe, it, expect } from 'vitest';
import { fromIndex, searchDocs, toIndex, type ShelfDoc } from './shelf-search';
import { SECTIONS } from './data';
import { getAllNormativDocs } from '../normativ-data';
import { NORMATIV_COUNT } from '../proof-data';
import { GET } from '@/app/api/normativ-index/route';

const DOCS: ShelfDoc[] = [
  { slug: 'sp-17-13330-2017', designation: 'СП 17.13330.2017', title: 'Кровли' },
  { slug: 'sp-48-13330-2019', designation: 'СП 48.13330.2019', title: 'Организация строительства' },
  { slug: 'sp-70-13330-2012', designation: 'СП 70.13330.2012', title: 'Несущие и ограждающие конструкции. Приёмка работ' },
];

describe('поиск по сводам правил на полке', () => {
  it('ищет по номеру и по слову названия, без учёта регистра', () => {
    expect(searchDocs(DOCS, '48', 5).map((d) => d.slug)).toEqual(['sp-48-13330-2019']);
    expect(searchDocs(DOCS, 'КРОВЛИ', 5).map((d) => d.slug)).toEqual(['sp-17-13330-2017']);
  });

  it('требует каждое слово запроса', () => {
    expect(searchDocs(DOCS, 'сп 13330', 5)).toHaveLength(3);
    expect(searchDocs(DOCS, 'организация кровли', 5)).toEqual([]);
  });

  it('не различает «е» и «ё»', () => {
    expect(searchDocs(DOCS, 'приемка', 5).map((d) => d.slug)).toEqual(['sp-70-13330-2012']);
  });

  it('держит предел выдачи, а на пустой запрос не отдаёт ничего', () => {
    expect(searchDocs(DOCS, 'сп', 2)).toHaveLength(2);
    expect(searchDocs(DOCS, '   ', 5)).toEqual([]);
  });

  it('список для поиска сворачивается и разворачивается без потерь', () => {
    expect(fromIndex(toIndex(DOCS))).toEqual(DOCS);
  });
});

describe('список сводов правил для поиска', () => {
  it('отдаёт весь корпус строками [адрес, обозначение, название]', async () => {
    const rows = (await (await GET()).json()) as unknown[];
    expect(rows).toHaveLength(NORMATIV_COUNT);
    for (const row of rows) {
      expect(Array.isArray(row) && row.length === 3 && row.every((cell) => typeof cell === 'string' && cell !== ''), JSON.stringify(row)).toBe(true);
    }
  });

  it('ходовые документы полки находятся в нём по своему обозначению', async () => {
    // Без запроса карточка показывает эти документы из страницы, с запросом — ищет в списке:
    // пример из подсказки поля обязан находиться
    const docs = fromIndex(toIndex(await getAllNormativDocs()));
    const popular = SECTIONS.free.binders.find((b) => b.search)?.docs ?? [];
    expect(popular.length).toBeGreaterThan(0);
    for (const [slug, code] of popular) {
      expect(searchDocs(docs, code, 5).map((d) => d.slug), code).toContain(slug);
    }
  });
});
