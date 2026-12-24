import Link from 'next/link';
import { authorPath, type Author } from '@/lib/authors';

/**
 * Знак автора вместо фото: инициалы в круге. Фотографии пока нет — как только
 * появится, она встанет сюда же (см. src/lib/authors.ts).
 */
export function AuthorMonogram({ initials, size = 52 }: { initials: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--accSoft)',
        color: 'var(--accent-strong)',
        fontFamily: 'var(--font-display)',
        fontSize: Math.round(size * 0.36),
        fontWeight: 600,
        letterSpacing: '0.02em',
      }}
    >
      {initials}
    </span>
  );
}

/**
 * Карточка автора под статьёй: кто написал и где прочитать о нём подробнее.
 * Имя — ссылка на страницу автора; на ней же список остальных его статей.
 */
export function AuthorCard({ author }: { author: Author }) {
  return (
    <aside
      aria-label="Об авторе"
      className="mt-12 flex items-start gap-4 rounded-lg border p-5"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-inset)' }}
    >
      <AuthorMonogram initials={author.initials} />
      <div className="min-w-0">
        <div
          className="mb-1 font-mono text-[10px] uppercase tracking-widest"
          style={{ color: 'var(--ink-mute)' }}
        >
          Автор
        </div>
        <Link
          href={authorPath(author)}
          rel="author"
          className="text-base font-semibold underline-offset-4 hover:underline"
          style={{ color: 'var(--ink)' }}
        >
          {author.name}
        </Link>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
          {author.lead}
        </p>
      </div>
    </aside>
  );
}
