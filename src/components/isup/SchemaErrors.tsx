import type { XsdSchema } from '@/lib/isup-data';

/** Ошибки проверки по схеме: дословное сообщение, что оно значит и что делать. */
export function SchemaErrors({ schema }: { schema: XsdSchema }) {
  return (
    <section className="section" style={{ background: 'var(--bg3)' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow-ref">Проверка</span>
          <h2>Какие ошибки находит проверка по схеме?</h2>
          <p>
            Сообщения приведены дословно — так их формулирует lxml, библиотека, которой «Комплид»
            проверяет XML по схеме. Получены проверкой примера выше с внесённой ошибкой, номер
            строки опущен. Другой валидатор сформулирует иначе, причина останется той же.
          </p>
        </div>
        <div style={{ display: 'grid', gap: 14 }}>
          {schema.errors.map((err, i) => (
            <div
              key={i}
              style={{
                padding: '20px 22px',
                background: 'var(--panel)',
                border: '1px solid var(--line2)',
                borderRadius: 12,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  borderRadius: 6,
                  background: 'oklch(0.62 0.18 27 / 0.12)',
                  color: 'var(--err)',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {err.kind}
              </div>
              <pre
                style={{
                  margin: '12px 0 0',
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'var(--inset)',
                  border: '1px solid var(--line2)',
                  overflowX: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  lineHeight: 1.55,
                  color: 'var(--t3)',
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere',
                }}
              >
                {err.message}
              </pre>
              <div style={{ marginTop: 14 }}>
                <div className="counter-label" style={{ marginTop: 0 }}>
                  Что это значит
                </div>
                <p style={{ margin: '7px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--t3)' }}>
                  {err.cause}
                </p>
              </div>
              <div style={{ marginTop: 14 }}>
                <div className="counter-label" style={{ marginTop: 0, color: 'var(--acc)' }}>
                  Что делать
                </div>
                <p style={{ margin: '7px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--t2)' }}>
                  {err.fix}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
