import { RolePricing, type PricingTierDef } from '@/components/blocks/RolePricing';
import { WAITLIST_MODE, WAITLIST_OFFER } from '@/lib/waitlist';

// Лимиты и цены — из prisma/seeds/subscription-plans.ts и plan-catalog.ts приложения
// (foreman_journal_basic / foreman_journal_pro, сверено 11.12.2026). Набор функций
// у Базового и Про один и тот же: различаются объекты, хранилище и месячный лимит
// ассистента. Месячного лимита на фото в приложении нет.

const SIGNUP_TRIAL =
  'https://app.komplid.ru/signup?plan=trial&role=prorab&utm_source=landing&utm_medium=organic&utm_campaign=prorab';

// До запуска первая карточка — ранний доступ: регистрация закрыта, и обещать
// «пробный период сейчас» нельзя. После запуска флаг вернёт карточку пробного периода.
const FIRST_TIER: PricingTierDef = WAITLIST_MODE
  ? {
      name: 'Ранний доступ',
      subtitle: 'Пока приложение в закрытой бете.',
      monthlyPrice: 0,
      priceNote: 'заявка без оплаты и без карты',
      features: [
        { text: 'Место в закрытой бете', included: true },
        { text: WAITLIST_OFFER, included: true },
        { text: '14 дней пробного периода после запуска', included: true },
        { text: 'Оплата до запуска', included: false },
        { text: 'Бесплатный тариф для ведения журнала', included: false },
      ],
      ctaLabel: 'Получить ранний доступ',
      ctaHref: SIGNUP_TRIAL,
    }
  : {
      name: 'Пробный период',
      subtitle: 'Проверить прямо на стройке.',
      monthlyPrice: 0,
      priceNote: '14 дней на Базовом и Про · без карты',
      features: [
        { text: 'Все функции выбранного тарифа', included: true },
        { text: 'Без привязки карты', included: true },
        { text: 'Работа без связи и синхронизация', included: true },
        { text: 'Автоматическое списание после пробного', included: false },
        { text: 'Бесплатный тариф для ведения журнала', included: false },
      ],
      ctaLabel: 'Начать пробный период',
      ctaHref: SIGNUP_TRIAL,
    };

const TIERS: PricingTierDef[] = [
  FIRST_TIER,
  {
    name: 'Базовый',
    subtitle: 'Один прораб, один объект.',
    monthlyPrice: 1900,
    priceNote: '1 объект · 10 ГБ · гости без ограничения',
    features: [
      { text: 'Журнал смены с телефона, работа без связи', included: true },
      { text: 'Голосовой ввод и фото с координатами', included: true },
      { text: 'Недостатки с фото, сроком и ответственным', included: true },
      { text: 'АОСР из записи журнала, XML по схемам Минстроя', included: true },
      { text: '5 объектов и 25 ГБ', included: false },
    ],
    ctaLabel: 'Выбрать Базовый',
    ctaHref:
      'https://app.komplid.ru/signup?plan=prorab-base&role=prorab&utm_source=landing&utm_medium=organic&utm_campaign=prorab',
  },
  {
    name: 'Про',
    subtitle: 'Один прораб, несколько объектов.',
    monthlyPrice: 2900,
    priceNote: 'до 5 объектов · 25 ГБ · гости без ограничения',
    features: [
      { text: 'Всё из Базового — набор функций тот же', included: true },
      { text: 'До 5 объектов одновременно', included: true },
      { text: 'Хранилище 25 ГБ', included: true },
      { text: 'Ассистент: 50 вопросов в месяц (в Базовом — 20)', included: true },
      { text: 'Заказчик и стройконтроль — гостями, бесплатно', included: true },
    ],
    ctaLabel: 'Выбрать Про',
    ctaHref:
      'https://app.komplid.ru/signup?plan=prorab-pro&role=prorab&utm_source=landing&utm_medium=organic&utm_campaign=prorab',
    featured: true,
    tag: 'Популярный',
  },
];

export function ProrabPricing() {
  return (
    <RolePricing
      eyebrow="Тарифы Прораб-Журнала"
      title="Базовый и Про — одни функции, разный объём"
      description="Приложение ставится на главный экран телефона без магазина приложений и пишет журнал без связи. Различаются число объектов, хранилище и лимит вопросов ассистенту. Годовая оплата — на 20% дешевле."
      tiers={TIERS}
    />
  );
}
