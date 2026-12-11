import { HeroShowcase } from './HeroShowcase';
import { SeatsCounter } from './SeatsCounter';
import { SiteCounters } from './SiteCounters';
import { HERO_COPY, HERO_FACTS } from '@/lib/home-data';
import { primaryCtaHref, primaryCtaLabel, WAITLIST_OFFER_SHORT } from '@/lib/waitlist';

/**
 * Первый экран: одно обещание, одно доказательство, одно действие.
 *
 * Три блока лежат в одной сетке (.hero-grid, раскладка — в globals.css):
 * текст с кнопками, показ продукта и доводы под кнопками. На широком экране
 * показ стоит справа во всю высоту; на телефоне он встаёт сразу под кнопки,
 * а доводы уходят под него — иначе до первого снимка приложения нужно было
 * листать целый экран.
 */
export function HomeHero({ normativCount }: { normativCount: number }) {
  return (
    <div className="grid-bg">
      <div className="hero-bleed">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow-ref hero-eyebrow">
              <span>{HERO_COPY.audience}</span>
              <span className="hero-eyebrow__motto">{HERO_COPY.motto}</span>
            </div>

            {/* Заголовок — результат; прямой ответ «что это» — абзацем ниже, для AEO */}
            <h1 className="hero-title">{HERO_COPY.title}</h1>

            <p className="hero-sub">{HERO_COPY.subtitle}</p>

            <div className="hero-actions">
              <a
                href={primaryCtaHref('https://app.komplid.ru/signup')}
                className="btn-accent hero-btn"
                data-goal="cta_click"
                data-goal-source="hero"
              >
                {primaryCtaLabel('Попробовать бесплатно')}
                <span style={{ fontFamily: 'var(--font-mono)' }}>→</span>
              </a>
              {/* Вторая кнопка оставляет человека на странице: база СП уводила
                  с главной и по-прежнему стоит в меню и в блоке ниже. */}
              <a href="#stages" className="btn-outline hero-btn hero-btn--more">
                Как это работает
              </a>
            </div>
          </div>

          <HeroShowcase />

          <div className="hero-proof">
            <ul className="hero-facts">
              {HERO_FACTS.map((fact) => (
                <li key={fact}>
                  <span className="hero-facts__dot" />
                  {fact}
                </li>
              ))}
            </ul>

            <p className="hero-offer">
              <span>{WAITLIST_OFFER_SHORT}</span>
              <SeatsCounter />
            </p>
          </div>
        </div>
      </div>

      {/* Отбивка «стройплощадка» между героем и счётчиками — как в эталоне */}
      <div className="hatch-rule" />

      <SiteCounters normativCount={normativCount} />
    </div>
  );
}
