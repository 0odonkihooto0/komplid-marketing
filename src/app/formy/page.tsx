import type { Metadata } from 'next';
import Link from 'next/link';
import { DOC_FORMS, FORMS_HUB_NAME } from '@/lib/formy-data';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { ItemListSchema } from '@/components/seo/ItemListSchema';
import { Faq } from '@/components/blocks/Faq';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { seoTitle, seoDescription } from '@/lib/seo';

export const metadata: Metadata = {
  title: seoTitle('Формы исполнительной документации и КС: кто подписывает'),
  description:
    'Акты по приказу 344/пр, общий и специальные журналы, исполнительные схемы, КС-2 и КС-3. По каждой форме — кто подписывает, что прикладывают и за что возвращают.',
  alternates: { canonical: 'https://komplid.ru/formy' },
};

/**
 * Ответы хаба сверены с текстами норм 14.12.2026 (приказы Минстроя № 344/пр
 * и № 1026/пр, СП 48.13330.2019 из корпуса). До этого здесь стояло «формы актов
 * и журналов установлены приказами Минстроя» — для журнала входного контроля,
 * журнала бетонных работ и форм КС это неверно.
 */
const FAQ_ITEMS = [
  {
    question: 'Какие документы нужны на конкретный вид работ?',
    answer:
      'Перечень исполнительной документации объекта определяет и утверждает застройщик или технический заказчик — по составу из приказа Минстроя № 344/пр (п. 2 порядка). На скрытые работы оформляют акт освидетельствования скрытых работ, на ответственные конструкции и участки сетей — свои акты, геодезическую основу и разбивку осей принимают отдельными актами, ход работ ведут в общем и специальных журналах, фактическое положение конструкций показывают исполнительными схемами. Перечни скрытых работ, ответственных конструкций и участков сетей задают проект, рабочая документация и договор (СП 48.13330.2019, п. 8.2.4).',
  },
  {
    question: 'Кто подписывает акты исполнительной документации?',
    answer:
      'Три подписи есть всегда: представитель застройщика или технического заказчика по вопросам строительного контроля, представитель лица, осуществляющего строительство, и его представитель по вопросам строительного контроля (приказ № 344/пр, п. 3 порядка). Проектировщик подписывает, если застройщик привлёк его к проверке соответствия работ проекту; в акте на участки сетей предусмотрена ещё подпись эксплуатирующей организации. У журналов и учётных форм КС состав подписей свой — он указан на странице каждой формы.',
  },
  {
    question: 'Из-за чего возвращают исполнительную документацию?',
    answer:
      'Измеренной статистики возвратов у нас нет, поэтому называем не «самые частые» причины, а те, что прямо следуют из форм и порядка: в акте не указаны реквизиты документов о качестве применённых материалов, у подписанта нет распорядительного документа, подтверждающего полномочия, последующие работы начаты раньше подписания акта, подписанный документ не внесён в раздел 5 общего журнала работ. По каждой форме причины разобраны на её странице.',
  },
  {
    question: 'Где взять бланк формы?',
    answer:
      'Формы пяти актов освидетельствования — рекомендуемые образцы из приложений к составу исполнительной документации (приказ Минстроя № 344/пр), форма общего журнала работ утверждена приказом № 1026/пр. У журнала входного контроля и журнала бетонных работ формы, утверждённой этими приказами, нет; КС-2, КС-3 и КС-6а — унифицированные формы Госкомстата, с 2013 года необязательные. Готовые к заполнению бланки лежат в разделе «Шаблоны документов» — они бесплатны и не требуют регистрации.',
  },
  {
    question: 'Входят ли КС-2 и КС-3 в исполнительную документацию?',
    answer:
      'Нет. В составе исполнительной документации по приказу Минстроя № 344/пр их нет: КС-2, КС-3 и КС-6а — первичные учётные документы для расчётов. В реестр они включены потому, что исполнительную документацию передают застройщику вместе с актами выполненных работ — для оплаты (СП 48.13330.2019, п. 8.1.4).',
  },
];

export default function FormyPage() {
  const bySection = FORM_GROUPS();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: FORMS_HUB_NAME, url: 'https://komplid.ru/formy' },
        ]}
      />
      <ItemListSchema
        name="Формы исполнительной документации и учётные формы КС"
        items={DOC_FORMS.map((f) => ({
          name: f.name,
          url: `https://komplid.ru/formy/${f.slug}`,
        }))}
      />

      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow-ref">Реестр форм · {DOC_FORMS.length} документов</span>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, margin: '14px 0' }}>
              Какие документы нужны на этот вид работ — и кто их подписывает
            </h1>
            <p>
              По каждой форме: когда оформляется, кто ставит подпись и что подтверждает,
              что к ней прикладывают и из-за чего документ возвращают с приёмки. Кроме
              исполнительной документации в реестре есть учётные формы КС-2, КС-3 и КС-6а:
              в её состав они не входят, но сдаются вместе с ней.
            </p>
          </div>

          {bySection.map(([section, forms]) => (
            <div key={section} style={{ marginBottom: 34 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 14,
                  marginBottom: 14,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--t2)',
                }}
              >
                <span style={{ flex: 'none' }}>{section}</span>
                <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
              </div>

              <div className="mod-grid mod-grid--3">
                {forms.map((form) => (
                  <Link key={form.slug} href={`/formy/${form.slug}`} className="mod-featured">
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
                        {form.code}
                      </span>
                      <span
                        className="counter-label"
                        style={{ marginTop: 0, marginLeft: 'auto', letterSpacing: '0.08em' }}
                      >
                        {form.fileType}
                      </span>
                    </div>
                    <h2
                      style={{
                        margin: '12px 0 0',
                        fontSize: 16,
                        fontWeight: 500,
                        letterSpacing: 0,
                        color: 'var(--t1)',
                      }}
                    >
                      {form.name}
                    </h2>
                    <p
                      style={{
                        margin: '9px 0 0',
                        fontSize: 12.5,
                        lineHeight: 1.55,
                        color: 'var(--t3)',
                      }}
                    >
                      {form.summary}
                    </p>
                    <div
                      className="counter-label"
                      style={{ marginTop: 12, letterSpacing: '0.06em' }}
                    >
                      {form.basis}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Faq eyebrow="Часто спрашивают" title="Вопросы о составе документации" items={FAQ_ITEMS} />

      <WaitlistSection source="formy" />
    </>
  );
}

/** Группирует формы по разделу, сохраняя порядок появления. */
function FORM_GROUPS(): Array<[string, typeof DOC_FORMS[number][]]> {
  const map = new Map<string, typeof DOC_FORMS[number][]>();
  for (const form of DOC_FORMS) {
    const list = map.get(form.section) ?? [];
    list.push(form);
    map.set(form.section, list);
  }
  return [...map.entries()];
}
