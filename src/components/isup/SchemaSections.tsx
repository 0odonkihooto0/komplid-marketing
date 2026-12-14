import type { XsdSchema } from '@/lib/isup-data';

/** Элементы схемы: имя как в XSD, тип, обязательность и что в элементе лежит. */
export function SchemaFields({ schema }: { schema: XsdSchema }) {
  return (
    <section className="section" style={{ background: 'var(--bg3)' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow-ref">Состав</span>
          <h2>Какие элементы есть в схеме?</h2>
          <p>
            Имена — буква в букву как в файле схемы. Префиксы типов: ct — общие типы комплекта
            (types/CommonTypes.xsd), bt — базовые типы (types/BaseTypes.xsd), xs — стандартные
            типы XML Schema. Таблица не повторяет схему целиком: редкие необязательные элементы
            опущены.
          </p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 760 }}>
            <thead>
              <tr>
                <th style={headCell}>Элемент</th>
                <th style={headCell}>Тип</th>
                <th style={headCell}>Обязателен</th>
                <th style={headCell}>Что в нём</th>
              </tr>
            </thead>
            <tbody>
              {schema.fields.map((f) => (
                <tr key={f.name}>
                  <td style={{ ...monoCell, fontSize: 13, color: 'var(--t1)' }}>
                    {/* Варианты выбора — по одному в строке, иначе колонка расползается */}
                    {f.name.split(' | ').map((part, i) => (
                      <div key={part}>{i > 0 ? `| ${part}` : part}</div>
                    ))}
                  </td>
                  <td style={{ ...monoCell, fontSize: 12, color: 'var(--t4)' }}>{f.type}</td>
                  <td
                    style={{
                      ...bodyCell,
                      whiteSpace: 'nowrap',
                      color: f.required ? 'var(--t1)' : 'var(--t4)',
                    }}
                  >
                    {f.required ? 'да' : 'нет'}
                  </td>
                  <td style={{ ...bodyCell, color: 'var(--t3)' }}>{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Состав многофайлового комплекта: у каждой части своя корневая схема. */
export function SchemaParts({ schema }: { schema: XsdSchema }) {
  if (!schema.parts) return null;

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow-ref">Комплект</span>
          <h2>Из каких файлов состоит комплект?</h2>
          <p>
            Каждый файл комплекта проверяется по своей схеме. Связи между файлами — совпадающие
            идентификаторы; проверка по схеме их не сверяет.
          </p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
            <thead>
              <tr>
                <th style={headCell}>Файл схемы</th>
                <th style={headCell}>Корневой элемент</th>
                <th style={headCell}>Что описывает</th>
              </tr>
            </thead>
            <tbody>
              {schema.parts.map((part) => (
                <tr key={part.file}>
                  <td style={{ ...monoCell, fontSize: 12.5, color: 'var(--t1)' }}>{part.file}</td>
                  <td style={{ ...monoCell, fontSize: 12.5, color: 'var(--t3)' }}>{part.root}</td>
                  <td style={{ ...bodyCell, color: 'var(--t3)' }}>{part.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const headCell: React.CSSProperties = {
  textAlign: 'left',
  padding: '0 16px 12px',
  borderBottom: '1px solid var(--line3)',
  fontFamily: 'var(--font-mono)',
  fontSize: 10.5,
  fontWeight: 500,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--t4)',
};

const bodyCell: React.CSSProperties = {
  padding: '14px 16px',
  borderBottom: '1px solid var(--lineSoft)',
  fontSize: 13.5,
  lineHeight: 1.5,
  verticalAlign: 'top',
};

/** Ячейка с именем из схемы: длинные имена переносятся, иначе таблица не помещается на телефоне. */
const monoCell: React.CSSProperties = {
  ...bodyCell,
  fontFamily: 'var(--font-mono)',
  overflowWrap: 'anywhere',
  maxWidth: 340,
};
