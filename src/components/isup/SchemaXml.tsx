import type { XsdSchema, XmlLine } from '@/lib/isup-data';

/** Цвет строки: комментарий о пропуске — тише всего, значение — заметнее служебного тега. */
const TONE_COLOR: Record<XmlLine['tone'], string> = {
  note: 'var(--t5)',
  tag: 'var(--t4)',
  val: 'var(--t2)',
};

/** Учебный фрагмент XML: структура по схеме, значения вымышлены. */
export function SchemaXml({ schema }: { schema: XsdSchema }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow-ref">Пример</span>
          <h2>Как выглядит XML по этой схеме?</h2>
          <p>{schema.xmlNote}</p>
        </div>
        <pre
          style={{
            margin: 0,
            padding: '20px 22px',
            borderRadius: 12,
            background: 'var(--inset)',
            border: '1px solid var(--line2)',
            overflowX: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            lineHeight: 1.7,
          }}
        >
          <code>
            {schema.xml.map((line, i) => (
              <div key={i} style={{ color: TONE_COLOR[line.tone] }}>
                {line.text || ' '}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
