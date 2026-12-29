import type { Metadata } from 'next';
import { DeskHero } from '@/components/home/desk/DeskHero';
import { RecordFlow } from '@/components/home/record/RecordFlow';
import { OrgSection } from '@/components/home/sections/OrgSection';
import { PeopleSection } from '@/components/home/sections/PeopleSection';
import { PriceFinder } from '@/components/home/sections/PriceFinder';
import { FreeShelf } from '@/components/home/sections/FreeShelf';
import { FairStatus } from '@/components/home/sections/FairStatus';
import { NormTicker } from '@/components/home/NormTicker';
import { Faq } from '@/components/blocks/Faq';
import { BetaCtaSection } from '@/components/home/BetaCtaSection';
import { SoftwareAppSchema } from '@/components/seo/SoftwareAppSchema';
import { ScrollGoal } from '@/components/analytics/ScrollGoal';
import { getAllBlogPosts } from '@/content-loader/blog';
import { getAllTemplates } from '@/content-loader/shablony';
import { CALCULATORS } from '@/lib/calculators-data';
import { DOC_FORMS } from '@/lib/formy-data';
import { GLOSSARY_TERMS } from '@/lib/glossariy-data';
import { SECTIONS } from '@/lib/home/data';
import { XSD_SCHEMAS } from '@/lib/isup-data';
import { getAllNormativDocs } from '@/lib/normativ-data';
import { MINSTROY_XML, MODULES_LABEL } from '@/lib/proof-data';
// Стили главной общие с эталоном дизайна (design/landing-reference.html)
import '@/styles/home-desk.css';
import '@/styles/home-sections.css';

export const metadata: Metadata = {
  // Марка — первой: по названию ищут именно главную. Дальше — предмет теми словами,
  // которыми его ищут: образный заголовок первого экрана их не держит (решение 25.12.2026).
  title: 'Комплид — система управления строительством: смета, ИД, КС-2',
  description:
    'Система управления строительством от сметы до сдачи объекта: смета, график, журнал работ, исполнительная документация, КС-2 и стройконтроль в одном окне.',
  alternates: { canonical: 'https://komplid.ru/' },
};

/** Сколько свежих статей показывает папка «Статьи» на полке */
const SHELF_POSTS = 4;

const FAQ_ITEMS = [
  {
    question: 'Что такое «Комплид»?',
    answer:
      `«Комплид» — российская облачная система управления строительными проектами. В ней ${MODULES_LABEL} в двух контурах: контур объекта — исполнительная документация, сметы, журналы, стройконтроль, график работ, снабжение, охрана труда и ТИМ; контур организации — портфель строек, документы, библиотека нормативов и люди. Подходит генподрядчикам, заказчикам, технадзору и одиночным специалистам.`,
  },
  {
    question: 'Чем «Комплид» отличается от корпоративных систем для стройки?',
    answer:
      'Тремя вещами. Во-первых, есть Профи-пакеты для одиночных специалистов от 1 900 ₽ в месяц — сметчик, ПТО или прораб платит за себя, а не за компанию. Во-вторых, мобильное приложение работает офлайн: журнал пишется на площадке без связи и синхронизируется потом. В-третьих, цены опубликованы, а не «по запросу».',
  },
  {
    question: 'Сколько стоит «Комплид»?',
    answer:
      'Для специалистов: Базовый 1 900 ₽/мес, Про 2 900 ₽/мес. Для команд: «Команда Старт» 12 000 ₽/мес на 10 человек и один объект, «Команда Рост» 24 000 ₽/мес на 25 человек и три объекта, «Команда» 48 000 ₽/мес на 50 человек и десять объектов, «Корпоративный» — по счёту. Годовая оплата дешевле на 20%. Все модули открыты в любом платном тарифе, различаются только лимиты: люди, объекты, хранилище.',
  },
  {
    question: 'Кто подписывает акт освидетельствования скрытых работ?',
    answer:
      // Пять подписантов — по тексту формы (src/lib/formy-data.ts); проверка перед отправкой — по коду приложения
      'По форме из приказа Минстроя 344/пр акт подписывают: представитель застройщика или технического заказчика по вопросам строительного контроля, представитель лица, осуществляющего строительство, его же специалист по строительному контролю, представитель проектировщика — если его привлёк застройщик, и представитель лица, выполнившего работы. В «Комплид» подписанты подставляются из сторон договора, а перед отправкой на подпись система проверяет реквизиты сторон и приказы о назначении.',
  },
  {
    question: 'Хранятся ли данные в России?',
    answer:
      'Да. Инфраструктура размещена в российских центрах обработки данных, платформа соответствует требованиям ФЗ-152 о персональных данных. Данные не передаются в зарубежные юрисдикции.',
  },
  {
    question: 'Работает ли «Комплид» офлайн на стройке?',
    answer:
      'Да. Приложение ставится на телефон из браузера и работает без связи: прораб ведёт общий журнал работ, делает фото с координатами и фиксирует недостатки, а при появлении сети всё отправляется само. Без сети не работают подпись и голосовой ввод.',
  },
  {
    question: 'Можно ли сдать документацию в ИСУП?',
    answer:
      `«Комплид» формирует XML по официальным XSD-схемам Минстроя для ${MINSTROY_XML.total} видов исполнительной документации: актов освидетельствования, актов испытаний, общего журнала работ, журнала входного контроля и специальных журналов. Перед выгрузкой файл можно проверить по схеме. Пакет вы выгружаете и подаёте сами: прямой машинной передачи в ИСУП пока нет — она в разработке.`,
  },
  {
    question: 'Какая электронная подпись используется?',
    answer:
      'Сейчас работает простая электронная подпись с привязкой к месту: сохраняются координаты и время, есть геозона объекта — видно, кто и откуда подписал. Квалифицированная подпись через КриптоПро и машиночитаемая доверенность спроектированы, но пока не работают.',
  },
];

export default async function HomePage() {
  // Числа на полке — из самих разделов, а не цифрой в тексте: они обязаны совпадать
  // с каталогами, на которые ведут папки.
  const [normativDocs, posts, templates] = await Promise.all([getAllNormativDocs(), getAllBlogPosts(), getAllTemplates()]);
  const counts = {
    normativ: normativDocs.length,
    kalkulyator: CALCULATORS.length,
    shablony: templates.length,
    formy: DOC_FORMS.length,
    glossariy: GLOSSARY_TERMS.length,
    isup: XSD_SCHEMAS.length,
    blog: posts.length,
  };

  // В страницу идут только ходовые своды правил; весь список поиск полки берёт
  // по запросу (src/lib/home/shelf-search.ts) — иначе 349 названий лежали бы в каждом HTML главной
  const bySlug = new Map(normativDocs.map((doc) => [doc.slug, doc]));
  const popularDocs = (SECTIONS.free.binders.find((b) => b.search)?.docs ?? []).flatMap(([slug]) => {
    const doc = bySlug.get(slug);
    return doc ? [{ slug: doc.slug, designation: doc.designation, title: doc.title }] : [];
  });

  return (
    <>
      <SoftwareAppSchema
        name="Комплид"
        description={`Система управления строительными проектами: ${MODULES_LABEL} в одном контуре — ИД, сметы, журналы, стройконтроль, ТИМ.`}
        url="https://komplid.ru"
      />

      <ScrollGoal goal="home_scroll_half" />

      {/* Правило страницы: один факт — в одном блоке (design/landing-reference.html) */}
      <DeskHero />
      <RecordFlow />
      <OrgSection />
      <PeopleSection />
      <PriceFinder />
      <NormTicker />
      <FreeShelf
        popular={popularDocs}
        counts={counts}
        posts={posts.slice(0, SHELF_POSTS).map((post) => [post.title, `/blog/${post.slug}`] as const)}
      />
      <FairStatus />

      <Faq
        eyebrow="Часто спрашивают"
        title="Ответы на главные вопросы."
        items={FAQ_ITEMS}
        centered
      />

      <BetaCtaSection />
    </>
  );
}
