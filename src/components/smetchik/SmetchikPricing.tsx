import { RolePricing, type PricingTierDef } from '@/components/blocks/RolePricing';
import { WAITLIST_MODE, WAITLIST_OFFER } from '@/lib/waitlist';

// Лимиты и цены — из prisma/seeds/subscription-plans.ts и plan-catalog.ts приложения
// (smetchik_studio_basic / smetchik_studio_pro, сверено 11.12.2026). Набор функций
// у Базового и Про один и тот же: ссылки для заказчика и ФСНБ-2022 есть в обоих.
// Различаются объекты, хранилище и месячный лимит ассистента. Не выдумывать (CLAUDE.md §21).

const SIGNUP_TRIAL =
  'https://app.komplid.ru/signup?plan=trial&role=smetchik&utm_source=landing&utm_medium=organic&utm_campaign=smetchik';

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
        { text: 'Бесплатный тариф для работы со сметами', included: false },
      ],
      ctaLabel: 'Получить ранний доступ',
      ctaHref: SIGNUP_TRIAL,
    }
  : {
      name: 'Пробный период',
      subtitle: 'Посмотреть на своих сметах.',
      monthlyPrice: 0,
      priceNote: '14 дней на Базовом и Про · без карты',
      features: [
        { text: 'Все функции выбранного тарифа', included: true },
        { text: 'Без привязки карты', included: true },
        { text: 'Импорт своих смет', included: true },
        { text: 'Автоматическое списание после пробного', included: false },
        { text: 'Бесплатный тариф для работы со сметами', included: false },
      ],
      ctaLabel: 'Начать пробный период',
      ctaHref: SIGNUP_TRIAL,
    };

const TIERS: PricingTierDef[] = [
  FIRST_TIER,
  {
    name: 'Базовый',
    subtitle: 'Один сметчик, один объект.',
    monthlyPrice: 1900,
    priceNote: '1 объект · 10 ГБ · смет без лимита',
    features: [
      { text: 'Импорт из Гранд-Сметы и РИК (XML, .gge) и Excel', included: true },
      { text: 'Построчное сравнение двух версий', included: true },
      { text: 'Ссылка на смету для заказчика', included: true },
      { text: 'Справочники ФСНБ-2022 и выгрузка в формат Гранд-Сметы', included: true },
      { text: '5 объектов и 25 ГБ', included: false },
    ],
    ctaLabel: 'Выбрать Базовый',
    ctaHref:
      'https://app.komplid.ru/signup?plan=smetchik-base&role=smetchik&utm_source=landing&utm_medium=organic&utm_campaign=smetchik',
  },
  {
    name: 'Про',
    subtitle: 'Один сметчик, несколько объектов.',
    monthlyPrice: 2900,
    priceNote: 'до 5 объектов · 25 ГБ · смет без лимита',
    features: [
      { text: 'Всё из Базового — набор функций тот же', included: true },
      { text: 'До 5 объектов одновременно', included: true },
      { text: 'Хранилище 25 ГБ', included: true },
      { text: 'Ассистент: 50 вопросов в месяц (в Базовом — 20)', included: true },
      { text: 'Заказчик — гостем по ссылке, бесплатно', included: true },
    ],
    ctaLabel: 'Выбрать Про',
    ctaHref:
      'https://app.komplid.ru/signup?plan=smetchik-pro&role=smetchik&utm_source=landing&utm_medium=organic&utm_campaign=smetchik',
    featured: true,
    tag: 'Популярный',
  },
];

export function SmetchikPricing() {
  return (
    <RolePricing
      eyebrow="Тарифы Сметчик-Студио"
      title="Базовый и Про — одни функции, разный объём"
      description="Импорт, сравнение версий, ссылка для заказчика и справочники ФСНБ-2022 есть в обоих тарифах. Различаются число объектов, хранилище и лимит вопросов ассистенту. Годовая оплата — на 20% дешевле."
      tiers={TIERS}
    />
  );
}
