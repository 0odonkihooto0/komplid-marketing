'use client';

import type { ShelfDoc } from '@/lib/home/shelf-search';
import type { Binder } from '@/lib/home/types';
import { useDocSearch } from './useDocSearch';

const NOTE = {
  loading: 'Ищем по базе…',
  empty: 'Такого документа в базе нет. Проверьте номер или откройте всю базу.',
  failed: 'Список документов не загрузился. Проверьте связь или откройте всю базу.',
} as const;

/** Поиск по сводам правил в карточке папки «Нормативы». Без запроса — ходовые документы. */
export function DocSearch({ binder, popular }: { binder: Binder; popular: readonly ShelfDoc[] }) {
  const { query, type, warm, found, state } = useDocSearch(popular);
  const note = state === 'loading' || state === 'empty' || state === 'failed' ? NOTE[state] : '';

  return (
    <>
      <input
        type="search"
        value={query}
        placeholder={binder.search}
        aria-label="Поиск по сводам правил"
        onFocus={warm}
        onChange={(e) => type(e.target.value)}
      />
      <ul className="free-list">
        {found.map((d) => (
          <li key={d.slug}>
            {/* Страницы сводов правил — статические файлы: обычная ссылка, без клиентского перехода */}
            <a href={`/normativ/${d.slug}`}>
              <small>{d.designation}</small>
              {d.title}
            </a>
          </li>
        ))}
      </ul>
      {/* Одна строка на все состояния, и она всегда в дереве: живую область, которая появилась
          вместе с текстом, читалка экрана может не озвучить. Пустая — без отступа (.free-empty:empty). */}
      <p className="free-empty" role="status">
        {note}
      </p>
    </>
  );
}
