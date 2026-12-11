import Link from 'next/link';
import { clauseSourceUrl, type SpClause } from '@/lib/normativ-clauses';

/*
 * Дословный текст пункта и соседних пунктов. Нужен, чтобы пересказ выше можно
 * было сверить с первоисточником, не уходя со страницы: до 11.12.2026 разборы
 * приписывали номерам чужое содержание, и читатель не мог этого увидеть.
 * Совпадение цитат с корпусом проверяет normativ-clauses.test.ts.
 */

const quoteBox: React.CSSProperties = {
  margin: 0,
  padding: '20px 24px',
  background: 'var(--panel)',
  border: '1px solid var(--line2)',
  borderLeft: '3px solid var(--acc)',
  borderRadius: 10,
  fontSize: 15,
  lineHeight: 1.6,
  color: 'var(--t2)',
};

/** Фрагмент из середины предложения читается с многоточием в начале. */
function fragment(text: string): string {
  return /^[а-яё]/.test(text) ? `…${text}` : text;
}

/** Текст разбираемого пункта. */
export function ClauseText({ clause, docLabel }: { clause: SpClause; docLabel: string }) {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <div className="section-head">
          <span className="eyebrow-ref">Первоисточник</span>
          <h2>Что написано в пункте {clause.clause}</h2>
          <p>Дословно по тексту {docLabel}, ссылки на библиографию опущены.</p>
        </div>
        <blockquote style={quoteBox}>
          {clause.text.map((t, i) => (
            <p key={t} style={{ margin: i === 0 ? 0 : '10px 0 0' }}>
              {fragment(t)}
            </p>
          ))}
        </blockquote>
        <div style={{ marginTop: 16 }}>
          <Link href={clauseSourceUrl(clause)} className="btn-outline">
            Пункт {clause.clause} в полном тексте
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Соседние пункты, на которые опирается разбор. */
export function ClauseNearby({ clause }: { clause: SpClause }) {
  if (clause.nearby.length === 0) return null;
  return (
    <section className="section" style={{ background: 'var(--bg3)' }}>
      <div className="wrap" style={{ maxWidth: 900 }}>
        <div className="section-head">
          <span className="eyebrow-ref">Рядом в своде правил</span>
          <h2>Пункты, на которые опирается разбор</h2>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {clause.nearby.map((q) => (
            <blockquote key={q.clause} style={quoteBox}>
              <Link
                href={clauseSourceUrl(clause, q.clause)}
                style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color: 'var(--acc)' }}
              >
                п. {q.clause}
              </Link>
              <p style={{ margin: '8px 0 0' }}>{fragment(q.text)}</p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
