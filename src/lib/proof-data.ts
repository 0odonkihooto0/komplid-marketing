/**
 * Единая точка правды для всех соцдоказательств сайта.
 *
 * Правило: сюда попадает только то, что можно проверить прямо сейчас —
 * пересчитать файлы в репозитории, открыть код приложения, показать в интерфейсе.
 * Клиентские метрики и отзывы до появления настоящих клиентов не публикуются
 * (CLAUDE.md §21, docs/memory/marketing-decisions-2026-07.md).
 */

import { plural, withPlural } from './plural';

export interface PlatformFact {
  value: string;
  label: string;
}

/**
 * Сколько сводов правил открыто в разделе /normativ.
 *
 * Единственное место, где это число записано: до 14.12.2026 «323» стояло
 * в семи текстах сайта и разошлось бы с базой при первом же пополнении корпуса.
 * Тест сверяет константу с реестром `content/normativ/registry.json` —
 * после `publish.py` с новым составом корпуса он упадёт и напомнит её поправить.
 * Прочитать реестр прямо здесь нельзя: модуль импортируют клиентские компоненты.
 *
 * В базе только своды правил. ГОСТов в ней нет — «СП и ГОСТ» о сайте не пишем.
 */
export const NORMATIV_COUNT = 349;

const SVOD_FORMS = ['свод правил', 'свода правил', 'сводов правил'] as const;

/** «349 сводов правил» — число со словом в именительном падеже */
export const NORMATIV_SVODOV = withPlural(NORMATIV_COUNT, SVOD_FORMS);

/** «свода правил» / «сводов правил» — слово под число, без самого числа */
export function svodWord(count: number): string {
  return plural(count, SVOD_FORMS);
}

/** «из 349 сводов правил» — родительный падеж: 1 свода, 2 и больше — сводов */
export const NORMATIV_SVODOV_GENITIVE = `${NORMATIV_COUNT} ${plural(NORMATIV_COUNT, [
  'свода правил',
  'сводов правил',
  'сводов правил',
])}`;

/**
 * Факты о самой платформе: что уже открыто и работает.
 *
 * Это НЕ счётчики первого экрана — те собирает heroCounters() в src/lib/home-data.ts.
 * Здесь — объём того, что можно потрогать на сайте сегодня; набор используется
 * в блоке SocialProof.
 *
 * Каждый факт проверяется механически:
 * NORMATIV_COUNT — число документов в content/normativ/registry.json,
 * 22 — длина CALCULATORS в src/lib/calculators-data/index.ts,
 * 38 — видов исполнительной документации, которые приложение выгружает в XML
 *      по XSD-схемам Минстроя (см. MINSTROY_XML ниже),
 * MODULES_COUNT — модули приложения в двух контурах (см. ниже).
 */

/**
 * Сколько модулей в приложении: 17 в контуре объекта и 7 общих разделов —
 * ровно пункты меню приложения (решение владельца 24.12.2026, до этого сайт
 * называл 21). Сами наборы с названиями лежат в src/lib/home-data.ts; тест
 * home-data.test.ts сверяет с ними эту константу. Вычислить её из наборов здесь
 * нельзя: home-data сам импортирует этот модуль.
 */
export const MODULES_COUNT = 24;

export const MODULE_FORMS = ['модуль', 'модуля', 'модулей'] as const;

/** «24 модуля» — число со словом, для текстов и описаний страниц */
export const MODULES_LABEL = withPlural(MODULES_COUNT, MODULE_FORMS);

/**
 * Сколько видов исполнительной документации приложение выгружает в XML
 * по XSD-схемам Минстроя.
 *
 * Сверено по коду приложения 11.12.2026: карта «вид документа → корневая схема»
 * в `stroydocs/src/lib/estimates/minstroy/id/validate-id-client.ts` (29 записей)
 * плюс девять специальных журналов из `.../id/journals/registry.ts`.
 *
 * Раньше сайт говорил «12 комплектов схем». Это число пришло из сметных схем
 * госэкспертизы (их в приложении тоже двенадцать) и к исполнительной
 * документации не относилось; видов документов оно не считало никогда.
 * Проверка по схеме перед выгрузкой есть, но выгрузку она не блокирует,
 * а подаёт пакет пользователь сам — прямой передачи в ИСУП нет.
 */
export const MINSTROY_XML = {
  /** АОСР, АООК, АОУСИТО, АОГРОКС, акт разбивки осей */
  inspectionActs: 5,
  /** Акты испытаний и приёмки: трубопроводы, отопление, ВИК, входной контроль и др. */
  testActs: 15,
  /** Извещения, приказ о назначении, предписание, ведомость отступлений и др. */
  otherDocs: 7,
  /** ОЖР, журнал входного контроля и девять специальных журналов */
  journals: 11,
  total: 38,
} as const;

export const PLATFORM_FACTS: PlatformFact[] = [
  { value: String(NORMATIV_COUNT), label: svodWord(NORMATIV_COUNT) },
  { value: '22', label: 'калькулятора' },
  { value: String(MINSTROY_XML.total), label: 'видов ИД в XML' },
  { value: String(MODULES_COUNT), label: plural(MODULES_COUNT, MODULE_FORMS) },
];

export interface BetaMetric {
  number: string;
  label: string;
  description: string;
}

/**
 * Метрики беты для тёмного блока «Комплид в цифрах».
 *
 * Пусто до запуска — блок не рендерится (см. hasBetaMetrics ниже).
 * Заполнять ТОЛЬКО измеренными данными из /admin/billing основного приложения,
 * с датой замера в description. Никаких «расчётных» и «ожидаемых» величин:
 * ровно на этом сайт уже один раз обжёгся.
 */
export const BETA_METRICS: BetaMetric[] = [];

export const hasBetaMetrics = BETA_METRICS.length > 0;

export interface Testimonial {
  text: string;
  author: { name: string; role: string; initials: string };
  stats: Array<{ label: string; value: string }>;
}

/**
 * Отзывы. Пусто до появления реальных клиентов.
 * Условие публикации: живой пользователь + письменное согласие на имя и компанию.
 */
export const TESTIMONIALS: Testimonial[] = [];
