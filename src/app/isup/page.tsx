import type { Metadata } from 'next';
import {
  XSD_SCHEMAS,
  ISUP_FLOW,
  ISUP_HUB_FAQ,
  MINSTROY_XML_KINDS,
  ORDER_344_URL,
} from '@/lib/isup-data';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { ItemListSchema } from '@/components/seo/ItemListSchema';
import { HowToSchema } from '@/components/seo/HowToSchema';
import { Faq } from '@/components/blocks/Faq';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { SchemaCard } from '@/components/isup/SchemaCard';
import { seoTitle, seoDescription } from '@/lib/seo';

// Заголовок — не длиннее 50 знаков: layout добавляет « | Комплид». Описание — до 155.
export const metadata: Metadata = {
  title: seoTitle('XSD-схемы исполнительной документации Минстроя'),
  description: seoDescription(
    'XSD-схемы исполнительной документации Минстроя: элементы АОСР, АООК, АОУСИТО, АОГРОКС, ОЖР и ЖВК, пример XML, ошибки проверки перед подачей в ИСУП.',
  ),
  alternates: { canonical: 'https://komplid.ru/isup' },
};

export default function IsupPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: 'ИСУП и XSD-схемы', url: 'https://komplid.ru/isup' },
        ]}
      />
      <ItemListSchema
        name="XSD-схемы исполнительной документации Минстроя"
        items={XSD_SCHEMAS.map((s) => ({
          name: s.name,
          url: `https://komplid.ru/isup/${s.slug}`,
        }))}
      />
      <HowToSchema
        name="Как подготовить XML исполнительной документации к подаче в ИСУП"
        description="Порядок подготовки XML-файлов исполнительной документации по XSD-схемам Минстроя."
        steps={ISUP_FLOW.map((f) => `${f.title}. ${f.text}`)}
      />

      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow-ref">
              XML исполнительной документации · {MINSTROY_XML_KINDS} видов документов
            </span>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, margin: '14px 0' }}>
              XSD-схемы исполнительной документации: элементы, типы, ошибки проверки
            </h1>
            {/* Прямой ответ и нормативная опора — первым абзацем */}
            <p>
              XSD-схема задаёт, из каких элементов состоит XML-файл документа, в каком порядке они
              идут и какие значения допустимы. По пункту 4 Порядка ведения исполнительной
              документации (приложение № 2 к{' '}
              <a href={ORDER_344_URL} target="_blank" rel="noopener noreferrer">
                приказу Минстроя от 16.05.2023 № 344/пр
              </a>
              ) электронная исполнительная документация формируется в виде файлов формата XML.
              Ниже — разбор шести схем по самим файлам: настоящие имена элементов, обязательность,
              пример XML и сообщения валидатора.
            </p>
          </div>

          {/* Честный статус — сразу, а не мелким шрифтом внизу */}
          <div
            style={{
              marginBottom: 34,
              padding: '18px 22px',
              borderRadius: 12,
              background: 'var(--accCard)',
              border: '1px solid var(--acc)',
              maxWidth: 860,
            }}
          >
            <div className="counter-label" style={{ marginTop: 0, color: 'var(--acc)' }}>
              Что делает «Комплид»
            </div>
            <p style={{ margin: '9px 0 0', fontSize: 14.5, lineHeight: 1.55, color: 'var(--t2)' }}>
              «Комплид» формирует XML по XSD-схемам Минстроя для {MINSTROY_XML_KINDS} видов
              исполнительной документации и перед выгрузкой проверяет файл по схеме: показывает
              ошибки, но выгрузку не запрещает. Файл или комплект вы скачиваете и подаёте сами —
              прямой машинной передачи в ИСУП у нас нет. Выгрузка XML доступна на платных тарифах.
            </p>
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 18px' }}>
            Как подготовить XML к подаче, если делаете это впервые?
          </h2>
          <div className="mod-grid mod-grid--5" style={{ marginBottom: 40 }}>
            {ISUP_FLOW.map((step) => (
              <div className="mod-featured" key={step.n}>
                <div className="counter-label" style={{ marginTop: 0, color: 'var(--acc)' }}>
                  {step.n}
                </div>
                <h3 style={{ margin: '10px 0 0', fontSize: 15, fontWeight: 500, letterSpacing: 0 }}>
                  {step.title}
                </h3>
                <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.5, color: 'var(--t3)' }}>
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 10px' }}>
            Какие схемы разобраны?
          </h2>
          <p style={{ margin: '0 0 18px', maxWidth: 860, fontSize: 14, lineHeight: 1.55, color: 'var(--t3)' }}>
            Четыре акта освидетельствования и два журнала. Сведения — по редакции комплекта схем,
            с которой работает «Комплид»: новая редакция схемы вводится в действие через три месяца
            после размещения на сайте Минстроя, поэтому актуальную сверяйте там.
          </p>
          <div className="mod-grid mod-grid--3">
            {XSD_SCHEMAS.map((s) => (
              <SchemaCard key={s.slug} schema={s} />
            ))}
          </div>
        </div>
      </section>

      <Faq
        eyebrow="Часто спрашивают"
        title="Вопросы об XML исполнительной документации"
        items={[...ISUP_HUB_FAQ]}
      />

      <WaitlistSection source="isup" />
    </>
  );
}
