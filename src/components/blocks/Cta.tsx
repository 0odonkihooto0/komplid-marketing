import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { isExternal } from '@/lib/utils';
import { MODULES_LABEL } from '@/lib/proof-data';

interface CtaProps {
  title: string;
  /** Необязательно: заголовка и доводов справа бывает достаточно */
  description?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  eyebrow?: string;
  benefits?: string[];
}

/**
 * Пункты по умолчанию — для страниц без своего списка (главная, калькуляторы).
 * Блок показывают только после запуска (`!WAITLIST_MODE`), поэтому слов «после запуска» в нём нет.
 * Только проверяемое по коду приложения (CLAUDE.md §21): пробный период 14 дней
 * на всех платных тарифах, один набор модулей, бесплатные гости. Прежние
 * «7 дней на Базовом», «настройка за 1 день» и часы поддержки сняты 24.12.2026:
 * первое расходилось с приложением, остальное ничем не подтверждалось.
 */
const DEFAULT_BENEFITS = [
  '14 дней пробного периода на платных тарифах',
  `Все ${MODULES_LABEL} — в любом платном тарифе`,
  'Заказчик и стройконтроль заходят гостями — бесплатно',
  'Данные в РФ · ФЗ-152',
];

export function Cta({ title, description, primary, secondary, eyebrow, benefits = DEFAULT_BENEFITS }: CtaProps) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        {/* Сетка и поля — классом .cta-box: их меняет ширина экрана, а инлайновый стиль
            медиазапрос перебить не даёт (до 29.12.2026 блок на телефоне стоял в две колонки) */}
        <div
          className="cta-box"
          style={{
            background: 'var(--bg-invert)',
            color: 'var(--ink-invert)',
            borderRadius: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Accent gradient overlay */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(700px 300px at 100% 0%, color-mix(in oklch, var(--accent) 25%, transparent), transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative' }}>
            {eyebrow && (
              <span
                className="eyebrow"
                style={{ color: 'var(--accent)', marginBottom: 12, display: 'block' }}
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontSize: 'clamp(26px, 3vw, 36px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                fontWeight: 500,
                margin: '12px 0 14px',
                color: 'var(--ink-invert)',
              }}
            >
              {title}
            </h2>
            {description && (
              <p style={{ margin: '0 0 24px', color: 'var(--ink-invert-mute)', fontSize: 15, lineHeight: 1.55 }}>
                {description}
              </p>
            )}
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', marginTop: description ? 0 : 10 }}>
              {isExternal(primary.href) ? (
                <a href={primary.href} className="btn-accent">
                  {primary.label} <ArrowRight size={14} />
                </a>
              ) : (
                <Link href={primary.href} className="btn-accent">
                  {primary.label} <ArrowRight size={14} />
                </Link>
              )}
              {secondary && (
                isExternal(secondary.href) ? (
                  <a href={secondary.href} style={{ color: 'var(--ink-invert)', fontWeight: 500, fontSize: 14, textDecoration: 'underline', textUnderlineOffset: 3 }}>
                    {secondary.label}
                  </a>
                ) : (
                  <Link href={secondary.href} style={{ color: 'var(--ink-invert)', fontWeight: 500, fontSize: 14, textDecoration: 'underline', textUnderlineOffset: 3 }}>
                    {secondary.label}
                  </Link>
                )
              )}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              background: 'var(--bg-elev)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '22px 24px',
              color: 'var(--ink)',
              boxShadow: 'var(--shadow-2)',
            }}
          >
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {benefits.map((b) => (
                <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                  <span style={{ color: 'var(--ok)', flexShrink: 0, fontSize: 16 }}>✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
