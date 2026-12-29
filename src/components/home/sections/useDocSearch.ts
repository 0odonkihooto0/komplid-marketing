'use client';

import { useCallback, useState } from 'react';
import { fromIndex, searchDocs, SHELF_INDEX_URL, type ShelfDoc, type ShelfIndexRow } from '@/lib/home/shelf-search';

/** Сколько документов показывает карточка */
const SHOWN_DOCS = 5;

/** Один запрос на страницу: список не меняется, пока человек на сайте */
let pending: Promise<ShelfDoc[]> | null = null;

function loadIndex(): Promise<ShelfDoc[]> {
  pending ??= fetch(SHELF_INDEX_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`Список сводов правил: ответ ${res.status}`);
      return res.json() as Promise<ShelfIndexRow[]>;
    })
    .then(fromIndex)
    .catch((error: unknown) => {
      // Неудачу не запоминаем: следующая попытка поиска запросит список заново
      pending = null;
      throw error;
    });
  return pending;
}

/** Что показать под полем: ходовые документы, найденное, «ищем» или «не загрузилось» */
export type DocSearchState = 'popular' | 'loading' | 'found' | 'empty' | 'failed';

/**
 * Поиск по всем сводам правил базы. Список подгружается, когда курсор встаёт в поле:
 * к первой букве он обычно уже на месте. Без запроса показываются ходовые документы.
 */
export function useDocSearch(popular: readonly ShelfDoc[]) {
  const [query, setQuery] = useState('');
  const [docs, setDocs] = useState<readonly ShelfDoc[] | null>(null);
  const [failed, setFailed] = useState(false);

  const warm = useCallback(() => {
    if (docs) return;
    setFailed(false);
    loadIndex().then(setDocs, () => setFailed(true));
  }, [docs]);

  const type = (value: string) => {
    setQuery(value);
    // Поле могло получить текст без фокуса (вставка, автозаполнение) — список нужен и тогда
    if (value.trim()) warm();
  };

  const asked = query.trim() !== '';
  const found = !asked ? popular.slice(0, SHOWN_DOCS) : docs ? searchDocs(docs, query, SHOWN_DOCS) : [];
  let state: DocSearchState = 'popular';
  if (asked) state = docs ? (found.length ? 'found' : 'empty') : failed ? 'failed' : 'loading';

  return { query, type, warm, found, state };
}
