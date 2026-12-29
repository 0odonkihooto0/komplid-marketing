'use client';

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { SECTIONS } from '@/lib/home/data';
import type { ShelfDoc } from '@/lib/home/shelf-search';
import { plural } from '@/lib/plural';
import { WAITLIST_MODE } from '@/lib/waitlist';
import { DocSearch } from './DocSearch';

interface Props {
  /** Ходовые своды правил — их карточка показывает без запроса; остальные ищет DocSearch */
  popular: readonly ShelfDoc[];
  /** Настоящее число материалов в разделе: id папки → число */
  counts: Readonly<Record<string, number>>;
  /** Свежие статьи для папки «Статьи»: [заголовок, адрес] */
  posts: ReadonlyArray<readonly [string, string]>;
}

const F = SECTIONS.free;

/**
 * «Этим можно пользоваться уже сегодня» — полка с папками открытых разделов сайта.
 * Заменила полосу счётчиков, «Что берём на себя» и «Свежие материалы». Все карточки
 * лежат в разметке (скрытые — с атрибутом hidden): ссылки на разделы нужны поисковику.
 */
export function FreeShelf({ popular, counts, posts }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section className="hs free" id="free">
      <div className="hs__in free__in">
        <div>
          <h2 className="hs__title">{F.title}</h2>
          <p className="hs__lead">{WAITLIST_MODE ? F.lead : F.leadLive}</p>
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
                  <DocSearch binder={b} popular={popular} />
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
