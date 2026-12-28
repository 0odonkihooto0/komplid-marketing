'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { SECTIONS } from '@/lib/home/data';
import type { Binder } from '@/lib/home/types';
import { plural } from '@/lib/plural';

/** Документ открытой базы: адрес, обозначение («СП 48.13330.2019») и название */
export interface ShelfDoc {
  slug: string;
  designation: string;
  title: string;
}

interface Props {
  /** Все своды правил базы — поиск идёт по ним, а не по примеру из данных */
  docs: readonly ShelfDoc[];
  /** Настоящее число материалов в разделе: id папки → число */
  counts: Readonly<Record<string, number>>;
  /** Свежие статьи для папки «Статьи»: [заголовок, адрес] */
  posts: ReadonlyArray<readonly [string, string]>;
}

const F = SECTIONS.free;
const SHOWN_DOCS = 5;

function DocSearch({ binder, docs }: { binder: Binder; docs: readonly ShelfDoc[] }) {
  const [query, setQuery] = useState('');
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    // Без запроса — ходовые своды правил из данных, а не первые по порядку реестра
    if (words.length === 0) {
      const bySlug = new Map(docs.map((d) => [d.slug, d]));
      const popular = (binder.docs ?? []).flatMap(([slug]) => bySlug.get(slug) ?? []);
      return (popular.length ? popular : docs).slice(0, SHOWN_DOCS);
    }
    return docs.filter((d) => words.every((w) => `${d.designation} ${d.title}`.toLowerCase().includes(w))).slice(0, SHOWN_DOCS);
  }, [binder.docs, docs, query]);

  return (
    <>
      <input type="search" value={query} placeholder={binder.search} aria-label="Поиск по сводам правил" onChange={(e) => setQuery(e.target.value)} />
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
      {found.length === 0 && <p className="free-empty">Такого документа в базе нет. Проверьте номер или откройте всю базу.</p>}
    </>
  );
}

/**
 * «Этим можно пользоваться уже сегодня» — полка с папками открытых разделов сайта.
 * Заменила полосу счётчиков, «Что берём на себя» и «Свежие материалы». Все карточки
 * лежат в разметке (скрытые — с атрибутом hidden): ссылки на разделы нужны поисковику.
 */
export function FreeShelf({ docs, counts, posts }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section className="hs free" id="free">
      <div className="hs__in free__in">
        <div>
          <h2 className="hs__title">{F.title}</h2>
          <p className="hs__lead">{F.lead}</p>
          <div className="free-shelf" role="group" aria-label="Открытые разделы сайта">
            {F.binders.map((b, i) => (
              <button
                key={b.id}
                type="button"
                className="free-binder"
                style={{ '--c': b.color, '--h': `${b.height}px` } as CSSProperties}
                aria-pressed={i === active}
                aria-label={`${b.label}: ${counts[b.id] ?? b.count}`}
                onClick={() => setActive(i)}
              >
                <span>{b.label}</span>
                <b>{counts[b.id] ?? b.count}</b>
              </button>
            ))}
          </div>
        </div>

        <div>
          {F.binders.map((b, i) => {
            const count = counts[b.id] ?? b.count;
            const items = b.id === 'blog' && posts.length ? posts.map(([title, href]) => [title, href, ''] as const) : (b.items ?? []);
            return (
              <div className="free-card" key={b.id} hidden={i !== active}>
                <h3>
                  {count} {plural(count, b.unit)}
                </h3>
                <p>{b.text}</p>
                {b.search ? (
                  <DocSearch binder={b} docs={docs} />
                ) : (
                  <ul className="free-list free-list--plain">
                    {items.map(([title, href, note]) => (
                      <li key={href}>
                        <Link href={href}>
                          {title}
                          {note && <small>{note}</small>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {b.groups && (
                  <ul className="free-groups">
                    {b.groups.map(([name, n]) => (
                      <li key={name}>
                        {name}
                        <b>{n}</b>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="free-card__more">
                  <Link href={b.href} className="hs-btn">
                    {b.more}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
