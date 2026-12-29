/**
 * Поиск по открытой базе сводов правил на полке главной.
 *
 * Список всех документов в страницу не зашит: это 62 КБ из 222 КБ её HTML ради поиска,
 * которым пользуется не каждый посетитель. В странице — пять ходовых документов,
 * полный список отдаёт /api/normativ-index, когда курсор встаёт в поле поиска.
 */

/** Документ открытой базы: адрес, обозначение («СП 48.13330.2019») и название */
export interface ShelfDoc {
  slug: string;
  designation: string;
  title: string;
}

/** Строка списка для поиска: [адрес, обозначение, название] — без имён полей файл заметно короче */
export type ShelfIndexRow = readonly [slug: string, designation: string, title: string];

/** Адрес списка всех сводов правил для поиска */
export const SHELF_INDEX_URL = '/api/normativ-index';

export function toIndex(docs: readonly ShelfDoc[]): ShelfIndexRow[] {
  return docs.map((d) => [d.slug, d.designation, d.title] as const);
}

export function fromIndex(rows: readonly ShelfIndexRow[]): ShelfDoc[] {
  return rows.map(([slug, designation, title]) => ({ slug, designation, title }));
}

/** Строчные буквы и «е» вместо «ё»: «приёмка» находится и по «приемка», и наоборот */
function fold(text: string): string {
  return text.toLowerCase().replace(/ё/g, 'е');
}

/**
 * Документы, в обозначении или названии которых есть каждое слово запроса.
 * Пустой запрос ничего не находит: что показать без запроса, решает вызывающий.
 */
export function searchDocs(docs: readonly ShelfDoc[], query: string, limit: number): ShelfDoc[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const found: ShelfDoc[] = [];
  for (const doc of docs) {
    const text = fold(`${doc.designation} ${doc.title}`);
    if (words.every((word) => text.includes(word))) {
      found.push(doc);
      if (found.length === limit) break;
    }
  }
  return found;
}
