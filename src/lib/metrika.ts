/**
 * Цели и просмотры Яндекс.Метрики — единая точка вызова.
 *
 * До 11.12.2026 в коде не было ни одного вызова reachGoal: счётчик стоял,
 * но сказать, какая страница приводит заявки, было нельзя.
 *
 * Каждая цель из METRIKA_GOALS должна быть заведена в кабинете счётчика:
 * «Цели → Добавить цель → JavaScript-событие», идентификатор — ключ из списка.
 * Без этого вызов уходит, но в отчётах цель не появляется. Порядок действий
 * для владельца — в docs/metrika-goals.md.
 */

/** Идентификаторы целей. Менять только вместе с целями в кабинете Метрики. */
export const METRIKA_GOALS = {
  /** Отправлена заявка на ранний доступ (любая форма сайта) */
  waitlist_submit: 'Заявка на ранний доступ',
  /** Скачан шаблон документа */
  template_download: 'Скачивание шаблона',
  /** Человек изменил значение в калькуляторе — посчитал своё */
  calc_use: 'Расчёт в калькуляторе',
  /** Нажата кнопка тарифа или профи-пакета */
  pricing_click: 'Нажатие кнопки тарифа',
  /** Нажата кнопка раннего доступа (шапка, первый экран, меню) */
  cta_click: 'Нажатие «Получить ранний доступ»',
  /** Главная прокручена до середины */
  home_scroll_half: 'Прокрутка главной до половины',
  /** Переключён шаг показа на первом экране — человек смотрит продукт */
  hero_step: 'Шаг показа на первом экране',
} as const;

export type MetrikaGoal = keyof typeof METRIKA_GOALS;

/** Параметры визита, которые уходят вместе с целью (видны в отчёте «Параметры визитов»). */
export type GoalParams = Record<string, string | number | boolean>;

type YmFunction = (counterId: number, method: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    ym?: YmFunction;
  }
}

/** Номер счётчика. Вмерзает в бандл на сборке — см. docs/memory/prod-build-env-chain.md. */
export function metrikaCounterId(): number | null {
  const raw = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (!raw) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Является ли строка известной целью — для целей, заданных атрибутом data-goal в разметке. */
export function isMetrikaGoal(value: string | undefined | null): value is MetrikaGoal {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(METRIKA_GOALS, value);
}

function ymCall(method: string, ...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  const id = metrikaCounterId();
  if (id === null || typeof window.ym !== 'function') return;
  try {
    window.ym(id, method, ...args);
  } catch {
    // Аналитика не должна ломать страницу: блокировщик рекламы или сбой tag.js
    // оставляют ym в неожиданном состоянии, а форма обязана работать и без него.
  }
}

/**
 * Зафиксировать достижение цели. Без счётчика (локальная разработка, блокировщик)
 * тихо ничего не делает.
 */
export function reachGoal(goal: MetrikaGoal, params?: GoalParams): void {
  if (params && Object.keys(params).length > 0) ymCall('reachGoal', goal, params);
  else ymCall('reachGoal', goal);
}

/**
 * Просмотр страницы при переходе внутри сайта.
 *
 * Переходы по ссылкам Next.js не перезагружают страницу, а Метрика сама их
 * не считает: по её документации для таких сайтов просмотр отправляется методом
 * hit. Без этого визит из трёх страниц выглядел как одна — глубина, страницы
 * выхода и путь к заявке были занижены.
 */
export function trackPageview(url: string, referer?: string): void {
  ymCall('hit', url, referer ? { referer } : undefined);
}
