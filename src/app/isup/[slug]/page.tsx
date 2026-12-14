import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { XSD_SCHEMAS, getXsdSchema } from '@/lib/isup-data';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { Faq } from '@/components/blocks/Faq';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { DocHubLinks } from '@/components/blocks/DocHubLinks';
import { SchemaFields, SchemaParts } from '@/components/isup/SchemaSections';
import { SchemaXml } from '@/components/isup/SchemaXml';
import { SchemaErrors } from '@/components/isup/SchemaErrors';
import { SchemaCard } from '@/components/isup/SchemaCard';
import { seoTitle, seoDescription } from '@/lib/seo';

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return XSD_SCHEMAS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const schema = getXsdSchema(slug);
  if (!schema) return {};

  // Заголовок и описание заданы в данных: их длину (50 и 155 знаков) держит тест
  return {
    title: seoTitle(schema.metaTitle),
    description: seoDescription(schema.metaDescription),
    alternates: { canonical: `https://komplid.ru/isup/${slug}` },
  };
}

export default async function SchemaPage({ params }: Params) {
  const { slug } = await params;
  const schema = getXsdSchema(slug);
  if (!schema) notFound();

  const others = XSD_SCHEMAS.filter((s) => s.slug !== slug).slice(0, 3);
  const chips = [
    { label: 'Файл схемы', value: schema.xsdFile },
    { label: 'Корневой элемент', value: schema.rootElement },
    { label: 'Версия файла схемы', value: schema.schemaVersion ?? 'в файле не указана' },
    { label: 'Пространство имён', value: schema.namespace },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: 'ИСУП и XSD-схемы', url: 'https://komplid.ru/isup' },
          { name: schema.code, url: `https://komplid.ru/isup/${slug}` },
        ]}
      />

      <div className="grid-bg">
        <div className="wrap" style={{ paddingTop: 52, paddingBottom: 44 }}>
          <span className="eyebrow-ref">
            {schema.group} · XSD-схема {schema.code}
          </span>
          <h1
            style={{
              margin: '18px 0 16px',
              maxWidth: 880,
              fontSize: 'clamp(26px, 3.6vw, 42px)',
              lineHeight: 1.08,
              fontWeight: 500,
            }}
          >
            {schema.h1}
          </h1>
          {/* Что это простыми словами — прямой ответ первым абзацем */}
          <p style={{ margin: 0, maxWidth: 800, fontSize: 16.5, lineHeight: 1.6, color: 'var(--t3)' }}>
            {schema.plain}
          </p>

          <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {chips.map((chip) => (
              <span
                key={chip.label}
                style={{
                  padding: '9px 14px',
                  borderRadius: 999,
                  background: 'var(--panel)',
                  border: '1px solid var(--line2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--t3)',
                  overflowWrap: 'anywhere',
                }}
              >
                <span style={{ color: 'var(--t5)' }}>{chip.label}: </span>
                {chip.value}
              </span>
            ))}
          </div>
          <p style={{ margin: '16px 0 0', maxWidth: 800, fontSize: 13, lineHeight: 1.55, color: 'var(--t4)' }}>
            Сведения — по редакции комплекта схем, с которой работает «Комплид». Схемы публикует
            Минстрой; актуальную редакцию сверяйте на его сайте.
          </p>
        </div>
      </div>

      <SchemaParts schema={schema} />
      <SchemaFields schema={schema} />
      <SchemaXml schema={schema} />
      <SchemaErrors schema={schema} />

      <Faq
        eyebrow="Часто спрашивают"
        title={`Вопросы по схеме ${schema.code}`}
        items={schema.faq.map((f) => ({ question: f.q, answer: f.a }))}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 14px' }}>Что ещё посмотреть?</h2>
          <p style={{ margin: '0 0 22px', fontSize: 14, lineHeight: 1.7, color: 'var(--t3)' }}>
            {schema.related.map((link, i) => (
              <span key={link.href}>
                {i > 0 && ' · '}
                <Link href={link.href}>{link.label}</Link>
              </span>
            ))}
            {' · '}
            <Link href="/isup">Все разобранные схемы</Link>
          </p>
          <div className="mod-grid mod-grid--3">
            {others.map((s) => (
              <SchemaCard key={s.slug} schema={s} />
            ))}
          </div>
        </div>
      </section>

      <DocHubLinks path={`/isup/${slug}`} />

      <WaitlistSection source={`isup-${slug}`} />
    </>
  );
}
