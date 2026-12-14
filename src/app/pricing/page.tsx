import type { Metadata } from 'next';
import { ProfiPackages } from '@/components/home/ProfiPackages';
import { TariffCards } from '@/components/home/TariffCards';
import { Faq } from '@/components/blocks/Faq';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { OBJECT_MODULES, ORG_MODULES } from '@/lib/home-data';
import { NORMATIV_SVODOV_GENITIVE } from '@/lib/proof-data';

const TOTAL_MODULES = OBJECT_MODULES.length + ORG_MODULES.length;

export const metadata: Metadata = {
  // absolute: марка уже стоит в самом заголовке, шаблон layout дописал бы её второй раз
  title: { absolute: 'Цены «Комплид»: специалисту от 1 900 ₽, команде от 12 000 ₽' },
  description:
    'Цены без «по запросу»: Профи-пакеты сметчику, ПТО и прорабу от 1 900 ₽/мес, командам — от 12 000 ₽/мес. Все модули в любом тарифе, годовая оплата −20%.',
  alternates: { canonical: 'https://komplid.ru/pricing' },
};

const FAQ_ITEMS = [
  {
    question: 'Сколько стоит «Комплид»?',
    answer:
      'Специалисту: Базовый 1 900 ₽/мес (1 объект, 10 ГБ), Про 2 900 ₽/мес (до 5 объектов, 25 ГБ). Команде: «Команда Старт» 12 000 ₽/мес на 10 человек и один объект, «Команда» 48 000 ₽/мес на 50 человек и десять объектов, «Корпоративный» — по счёту. Годовая оплата дешевле на 20%. После запуска на платных тарифах — 14 дней пробного периода; сейчас приложение в закрытой бете.',
  },
  {
    question: 'Чем тарифы отличаются по функциям?',
    answer:
      `Набором модулей — ничем: в любом платном тарифе открыты все модули (их ${TOTAL_MODULES}). Различаются число людей, количество активных строек, объём хранилища и месячный лимит вопросов ассистенту. Мы сознательно не режем функциональность по тарифам — иначе на объекте не хватает ровно того модуля, который сегодня нужен.`,
  },
  {
    question: 'Считаются ли заказчик и технадзор как пользователи?',
    answer:
      'Нет. Внешние участники — заказчик, строительный контроль, проектировщик — заходят гостями и места в тарифе не занимают; на платных тарифах их число не ограничено. Платите только за свою команду.',
  },
  {
    question: 'Есть ли бесплатный уровень?',
    answer:
      `Без регистрации открыты материалы самого сайта: база из ${NORMATIV_SVODOV_GENITIVE} с поиском и 22 инженерных калькулятора. В приложении бесплатный уровень есть, но без своих объектов и гостей — это профиль специалиста и комментарии. Бесплатного тарифа для ведения документов и для команд нет: это осознанное решение, чтобы неактивные аккаунты не тянули деньги с платящих.`,
  },
  {
    question: 'Как оплатить и что с закрывающими документами?',
    answer:
      'Специалист платит картой; компания — картой или по счёту, «Корпоративный» — только по счёту и договору. Закрывающие документы — через ЭДО. Исполнитель — ИП на упрощённой системе налогообложения, поэтому в счетах указано «НДС не облагается». До запуска приложения оплата не принимается.',
  },
  {
    question: 'Можно ли докупить хранилище отдельно?',
    answer:
      'Да, пакетами: +25 ГБ — 390 ₽/мес, +100 ГБ — 990 ₽/мес. Это дешевле, чем переходить на старший тариф ради одного места на диске.',
  },
];

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: 'Тарифы', url: 'https://komplid.ru/pricing' },
        ]}
      />

      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow-ref">Тарифы</span>
            <h1 style={{ fontSize: 'clamp(30px, 4vw, 46px)', fontWeight: 500, margin: '14px 0' }}>
              Прозрачные цены. Все лимиты — на виду.
            </h1>
            <p>
              Специалист платит за себя, компания — за команду. Все модули ({TOTAL_MODULES}) открыты
              в любом платном тарифе: различаются число людей, активных строек, объём хранилища
              и лимит вопросов ассистенту.
            </p>
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 18px' }}>
            Специалисту — Профи-пакеты
          </h2>
          <ProfiPackages />

          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '48px 0 18px' }}>
            Команде и компании
          </h2>
          <TariffCards />
        </div>
      </section>

      <Faq eyebrow="Часто спрашивают" title="Вопросы о тарифах" items={FAQ_ITEMS} centered />

      <WaitlistSection source="pricing" />
    </>
  );
}
