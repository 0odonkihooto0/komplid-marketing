import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { isExternal } from '@/lib/utils';

interface CtaLink {
  label: string;
  href: string;
}

interface HeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
  /**
   * Короткие проверяемые факты под кнопками («Данные в РФ · ФЗ-152»).
   * Нет фактов — нет и строки: подставлять сюда что-то по умолчанию нельзя.
   */
  facts?: readonly string[];
  /** Показ продукта справа — настоящий снимок приложения (RoleShot). Без него — одна колонка. */
  visual?: React.ReactNode;
  variant?: 'default' | 'compact';
}

function CtaButton({ cta, kind }: { cta: CtaLink; kind: 'primary' | 'secondary' }) {
  const className = kind === 'primary' ? 'btn-accent' : 'btn-outline';
  const content =
    kind === 'primary' ? (
      <>
        {cta.label}
        <ArrowRight size={14} />
      </>
    ) : (
      <>
        <Play size={13} />
        {cta.label}
      </>
    );
  // Цель Метрики — только у главной кнопки: вторая ведёт на шаблоны, а не к заявке
  const goal = kind === 'primary' ? { 'data-goal': 'cta_click', 'data-goal-source': 'role-hero' } : {};
  return isExternal(cta.href) ? (
    <a href={cta.href} className={className} {...goal}>
      {content}
    </a>
  ) : (
    <Link href={cta.href} className={className} {...goal}>
      {content}
    </Link>
  );
}

/**
 * Первый экран посадочных (/pto, /prorab, /smetchik) и реферальной страницы.
 *
 * До 11.12.2026 под кнопками была зашита строка «★★★★★ 4.8/5 · пробный период
 * без карты» — рейтинг без единого отзыва и пробный период, которого до запуска
 * нет. Это ст. 5 ФЗ «О рекламе» на четырёх страницах сразу (CLAUDE.md §21).
 * Теперь строка собирается только из фактов, которые передала страница.
 * Справа вместо заглушки «Dashboard Preview» — снимок приложения, если он есть.
 *
 * Раскладка — классами в globals.css (.role-hero*): инлайновый grid
 * не перестроить медиазапросом.
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  facts,
  visual,
  variant = 'default',
}: HeroProps) {
  return (
    <section className={`role-hero${variant === 'compact' ? ' role-hero--compact' : ''}`}>
      {/* Радиальный фон из design/landing-reference.html, секция .hero::before */}
      <div aria-hidden="true" className="role-hero__glow" />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div className={visual ? 'role-hero__grid role-hero__grid--visual' : 'role-hero__grid'}>
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}

            <h1 className="role-hero__title">{title}</h1>

            <p className="role-hero__sub">{subtitle}</p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <CtaButton cta={primaryCta} kind="primary" />
              {secondaryCta && <CtaButton cta={secondaryCta} kind="secondary" />}
            </div>

            {facts && facts.length > 0 && (
              <ul className="role-hero__facts">
                {facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            )}
          </div>

          {visual && <div className="role-hero__visual">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
