import { BetaAccessForm } from '@/components/forms/BetaAccessForm';
import { Cta } from '@/components/blocks/Cta';
import { signupHref, WAITLIST_ANCHOR, WAITLIST_MODE } from '@/lib/waitlist';
import { SeatsCounter } from './SeatsCounter';

/**
 * Финальный экран главной. Заменяет общий WaitlistSection именно здесь:
 * на остальных страницах он остаётся, а главной нужен блок из эталона —
 * с выбором канала связи и размером команды.
 *
 * Счётчик мест — реальный (`/api/waitlist-seats`), в прототипе на его месте
 * стояла захардкоженная цифра. Выдуманный дефицит — ст. 5 ФЗ «О рекламе».
 * Остаток показывается только после порога занятых мест (SEATS_COUNTER_MIN_TAKEN).
 * Оффер сказан один раз — в абзаце: раньше скидка стояла в блоке трижды.
 * Заголовок не обещает срока («на следующей неделе» было неправдой: приложение закрыто).
 *
 * После запуска (NEXT_PUBLIC_WAITLIST_MODE=0) бета закончена, и звать в «первую сотню»
 * нельзя: вместо формы встаёт тот же блок-призыв на регистрацию, что на страницах ролей.
 */
export function BetaCtaSection() {
  if (!WAITLIST_MODE) {
    return (
      // Якорь формы остаётся: на него ведут кнопки 349 страниц сводов правил и старые ссылки.
      // После запуска они приземляются на этот призыв, а не в верх страницы.
      <div id={WAITLIST_ANCHOR.slice(1)} style={{ scrollMarginTop: 72 }}>
        <Cta
          eyebrow="Пробный период 14 дней без карты"
          title="Попробуйте «Комплид» на своём объекте"
          description="Заведите объект, пригласите команду и запишите первую смену — журнал, график и фото соберутся из неё сами."
          primary={{ label: 'Попробовать бесплатно', href: signupHref('home') }}
          secondary={{ label: 'Сравнить тарифы', href: '/pricing' }}
        />
      </div>
    );
  }

  return (
    <section className="section beta-cta" id="ranniy-dostup-section">
      <div className="wrap-bleed">
        <div className="beta-cta__grid">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--acc)',
              }}
            >
              <span>Ранний доступ</span>
              <SeatsCounter />
            </div>

            <h2
              style={{
                margin: '20px 0 16px',
                fontSize: 'clamp(30px, 4.2vw, 46px)',
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                fontWeight: 500,
                textWrap: 'balance',
              }}
            >
              Займите место в первой сотне
            </h2>

            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--t3)' }}>
              Первые сто участников получают скидку 20% на первый год, перенос текущих объектов
              силами команды и прямую линию с разработчиками. Карта не нужна.
            </p>
          </div>

          <BetaAccessForm />
        </div>
      </div>
    </section>
  );
}
