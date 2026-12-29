import Link from 'next/link';
import type { RoleSolution } from '@/lib/solutions-data';
import { RoleScreen, RolePains, RoleDay } from './RoleSections';
import { RoleModules, RoleCompare } from './RoleModules';
import { Cta } from '@/components/blocks/Cta';
import { Faq } from '@/components/blocks/Faq';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { primaryCtaHref, primaryCtaLabel, signupHref, WAITLIST_MODE } from '@/lib/waitlist';

/**
 * Общий шаблон четырёх ролевых страниц. Отличаются они только данными
 * из src/lib/solutions-data.ts — отдельной вёрстки под каждую роль нет,
 * иначе четыре почти одинаковых файла разъедутся при первой же правке.
 */
export function RoleSolutionPage({ role }: { role: RoleSolution }) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: `Решение для ${role.genitive}`, url: `https://komplid.ru${role.url}` },
        ]}
      />

      <div className="grid-bg">
        <div className="wrap" style={{ paddingTop: 60, paddingBottom: 56 }}>
          {/* Раскладка — классом: инлайновые колонки перебивали медиазапрос, и на телефоне
              блок оставался в две колонки, а сводку справа срезало краем экрана */}
          <div className="solution-hero">
            <div>
              <span className="eyebrow-ref">{role.eyebrow}</span>
              <h1
                style={{
                  margin: '20px 0 18px',
                  fontSize: 'clamp(28px, 4vw, 44px)',
                  lineHeight: 1.06,
                  fontWeight: 500,
                }}
              >
                {role.h1}
              </h1>
              <p
                style={{
                  margin: '0 0 28px',
                  maxWidth: 560,
                  fontSize: 16.5,
                  lineHeight: 1.6,
                  color: 'var(--t3)',
                }}
              >
                {role.sub}
              </p>
              <div style={{ display: 'flex', gap: 11, flexWrap: 'wrap' }}>
                <a
                  href={primaryCtaHref(signupHref(`solutions-${role.id}`))}
                  className="btn-accent"
                  style={{ height: 48, padding: '0 22px', fontSize: 15, fontWeight: 600 }}
                >
                  {primaryCtaLabel('Попробовать бесплатно')}
                </a>
                <Link
                  href={role.secondaryHref}
                  className="btn-outline"
                  style={{ height: 48, padding: '0 20px', fontSize: 15 }}
                >
                  {role.secondaryCta}
                </Link>
              </div>
            </div>

            <RoleScreen role={role} />
          </div>
        </div>
      </div>

      <RolePains role={role} />
      <RoleDay role={role} />
      <RoleModules role={role} />
      <RoleCompare role={role} />

      <Faq
        eyebrow="Часто спрашивают"
        title={`Вопросы ${role.genitive}`}
        description={role.faqLead}
        items={role.faq.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* Заголовок-подводка стоял отдельной полосой над формой — два заголовка подряд про одно */}
      <WaitlistSection source={`solutions-${role.id}`} title={role.ctaTitle} />

      {/* После запуска формы нет: без этого блока страница кончалась бы вопросами, без призыва */}
      {!WAITLIST_MODE && (
        <Cta
          eyebrow="Пробный период 14 дней без карты"
          title={role.ctaTitle}
          primary={{ label: 'Попробовать бесплатно', href: signupHref(`solutions-${role.id}`) }}
          secondary={{ label: 'Сравнить тарифы', href: '/pricing' }}
        />
      )}
    </>
  );
}
