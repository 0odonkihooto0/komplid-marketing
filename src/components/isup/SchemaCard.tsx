import Link from 'next/link';
import type { XsdSchema } from '@/lib/isup-data';

/** Имя файла без каталога: в карточке хватает AOSR.xsd. */
function fileName(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1);
}

/** Карточка схемы для хаба и блока «Другие схемы». */
export function SchemaCard({ schema }: { schema: XsdSchema }) {
  return (
    <Link href={`/isup/${schema.slug}`} className="mod-featured">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            padding: '4px 9px',
            borderRadius: 6,
            background: 'var(--accSoft)',
            color: 'var(--acc)',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {schema.code}
        </span>
        {/* Имя файла — без капса: в именах схем регистр значим */}
        <span
          style={{
            marginLeft: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--t4)',
            overflowWrap: 'anywhere',
            textAlign: 'right',
          }}
        >
          {fileName(schema.xsdFile)}
        </span>
      </div>
      <h3 style={{ margin: '12px 0 0', fontSize: 16, fontWeight: 500, letterSpacing: 0 }}>
        {schema.short}
      </h3>
      <p style={{ margin: '9px 0 0', fontSize: 12.5, lineHeight: 1.55, color: 'var(--t3)' }}>
        {schema.teaser}
      </p>
    </Link>
  );
}
