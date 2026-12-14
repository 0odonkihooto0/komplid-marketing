import { RolePricing, type PricingTierDef } from '@/components/blocks/RolePricing';
import { WAITLIST_MODE, WAITLIST_OFFER } from '@/lib/waitlist';

// Лимиты и цены — из prisma/seeds/subscription-plans.ts и plan-catalog.ts приложения
// (id_master_basic / id_master_pro, сверено 11.12.2026). Набор функций у Базового и Про
// один и тот же: различаются объекты, хранилище и месячный лимит ассистента. Лимита
// на число документов в приложении нет. УКЭП КриптоПро и МЧД здесь не заявляем:
// в приложении их ещё нет (CLAUDE.md §21, docs/memory/app-feature-reality.md).

const SIGNUP_TRIAL =
  'https://app.komplid.ru/signup?plan=trial&role=pto&utm_source=landing&utm_medium=organic&utm_campaign=pto';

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
        { text: 'Бесплатный тариф для ведения документов', included: false },
      ],
      ctaLabel: 'Получить ранний доступ',
      ctaHref: SIGNUP_TRIAL,
    }
  : {
      name: 'Пробный период',
      subtitle: 'Проверить на своём объекте.',
      monthlyPrice: 0,
      priceNote: '14 дней на Базовом и Про · без карты',
      features: [
        { text: 'Все функции выбранного тарифа', included: true },
        { text: 'Без привязки карты', included: true },
        { text: 'Свои объекты и реальные документы', included: true },
        { text: 'Автоматическое списание после пробного', included: false },
        { text: 'Бесплатный тариф для ведения документов', included: false },
      ],
      ctaLabel: 'Начать пробный период',
      ctaHref: SIGNUP_TRIAL,
    };

const TIERS: PricingTierDef[] = [
  FIRST_TIER,
  {
    name: 'Базовый',
    subtitle: 'Один инженер, один объект.',
    monthlyPrice: 1900,
    priceNote: '1 объект · 10 ГБ · документов без лимита',
    features: [
      { text: 'АОСР из записи общего журнала, КС-2 и КС-3', included: true },
      { text: 'Маршруты согласования и подпись с геозоной', included: true },
      { text: 'XML по схемам Минстроя — 38 видов ИД', included: true },
      { text: 'Гости на согласование — бесплатно, без ограничения числа', included: true },
      { text: '5 объектов и 25 ГБ', included: false },
    ],
    ctaLabel: 'Выбрать Базовый',
    ctaHref:
      'https://app.komplid.ru/signup?plan=pto-base&role=pto&utm_source=landing&utm_medium=organic&utm_campaign=pto',
  },
  {
    name: 'Про',
    subtitle: 'Один инженер, несколько объектов.',
    monthlyPrice: 2900,
    priceNote: 'до 5 объектов · 25 ГБ · документов без лимита',
    features: [
      { text: 'Всё из Базового — набор функций тот же', included: true },
      { text: 'До 5 объектов одновременно', included: true },
      { text: 'Хранилище 25 ГБ', included: true },
      { text: 'Ассистент: 50 вопросов в месяц (в Базовом — 20)', included: true },
      { text: 'Гости на согласование — бесплатно, без ограничения числа', included: true },
    ],
    ctaLabel: 'Выбрать Про',
    ctaHref:
      'https://app.komplid.ru/signup?plan=pto-pro&role=pto&utm_source=landing&utm_medium=organic&utm_campaign=pto',
    featured: true,
    tag: 'Популярный',
  },
];

export function PtoPricing() {
  return (
    <RolePricing
      eyebrow="Тарифы ИД-Мастера"
      title="Базовый и Про — одни функции, разный объём"
      description="В обоих тарифах — АОСР из журнала, КС-2 и КС-3, маршруты согласования и XML по схемам Минстроя. Различаются число объектов, хранилище и лимит вопросов ассистенту. Годовая оплата — на 20% дешевле."
      tiers={TIERS}
    />
  );
}
