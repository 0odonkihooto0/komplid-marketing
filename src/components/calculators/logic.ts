import { addDays, startOfDay, isWeekend, format } from 'date-fns';

// Чистая расчётная логика калькуляторов — без React и DOM, чтобы покрыть
// тестами математику отдельно от рендера (CLAUDE.md §10: разделение UI и логики).

/**
 * Ставки НДС, которые предлагают калькуляторы. 0 — «без НДС» (освобождение),
 * а не ставка 0%: та относится к экспорту и к стройке на территории РФ не применяется.
 *
 * С 1 января 2026 года основная ставка — 22% (п. 3 ст. 164 НК в ред. закона
 * от 28.11.2025 № 425-ФЗ). До 11.12.2026 калькуляторы знали только 20% и молча
 * занижали НДС во всех актах 2026 года. 20% оставлена для отгрузок до 2026 года
 * и чтобы старые ссылки с ?vat=20 открывались как раньше. 5% и 7% — пониженные
 * ставки для плательщиков УСН (п. 8 ст. 164 НК).
 */
export const VAT_RATES = [22, 20, 10, 7, 5, 0] as const;
export type VatRate = (typeof VAT_RATES)[number];

/** Ставка по умолчанию — основная ставка текущего года. */
export const DEFAULT_VAT_RATE: VatRate = 22;

/** Подписи ставок в выпадающем списке. */
export const VAT_LABELS: Record<VatRate, string> = {
  22: '22% — основная ставка с 2026 года',
  20: '20% — отгрузки до 1 января 2026 года',
  10: '10% — пониженная ставка',
  7: '7% — УСН с уплатой НДС',
  5: '5% — УСН с уплатой НДС',
  0: 'Без НДС — освобождение (в том числе УСН до порога)',
};

/** Ставка из строки (параметр ссылки, значение select); чужое значение — null. */
export function parseVatRate(value: string | number): VatRate | null {
  const n = Number(value);
  return (VAT_RATES as readonly number[]).includes(n) && String(value).trim() !== '' ? (n as VatRate) : null;
}

// ─── Аванс подрядчику ───────────────────────────────────────────────────────

export interface AvansResult {
  advanceAmount: number;
  remaining: number;
  vatAmount: number;
  totalWithVat: number;
  advanceWithVat: number;
}

/** Ограничивает процент диапазоном [0, 100]. */
export function clampPercent(pct: number): number {
  return Math.min(100, Math.max(0, pct));
}

/** Расчёт аванса по контракту. advancePct ограничивается [0, 100]. */
export function computeAvans(amount: number, advancePct: number, vatRate: VatRate): AvansResult {
  const pct = clampPercent(advancePct);
  const advanceAmount = (amount * pct) / 100;
  const vatAmount = (amount * vatRate) / 100;
  return {
    advanceAmount,
    remaining: amount - advanceAmount,
    vatAmount,
    totalWithVat: amount + vatAmount,
    advanceWithVat: advanceAmount * (1 + vatRate / 100),
  };
}

// ─── КС-2: НДС с суммы акта ──────────────────────────────────────────────────

export interface Ks2Result {
  vatAmount: number;
  totalInclVat: number;
}

export function computeKs2(amount: number, vatRate: VatRate): Ks2Result {
  const vatAmount = (amount * vatRate) / 100;
  return { vatAmount, totalInclVat: amount + vatAmount };
}

// ─── Рабочие дни ──────────────────────────────────────────────────────────────

// Производственный календарь РФ 2026 — федеральные нерабочие праздничные дни.
// Set для O(1) проверки членства в циклах по датам.
export const HOLIDAYS_2026 = new Set<string>([
  '2026-01-01', '2026-01-02', '2026-01-05', '2026-01-06', '2026-01-07',
  '2026-01-08', '2026-01-09',  // Новый год + Рождество (с переносами)
  '2026-02-23',                // День защитника Отечества
  '2026-03-09',                // 8 марта (перенос с воскресенья)
  '2026-05-01', '2026-05-04',  // Праздник Весны и Труда + перенос
  '2026-05-11',                // День Победы + перенос
  '2026-06-12',                // День России
  '2026-11-04',                // День народного единства
]);

/** Рабочий ли день: не выходной и не федеральный праздник РФ 2026. */
export function isWorkingDay(d: Date): boolean {
  return !isWeekend(d) && !HOLIDAYS_2026.has(format(d, 'yyyy-MM-dd'));
}

/**
 * Число рабочих дней в интервале [start, end] включительно.
 * Итерируем по дням без материализации всего интервала в массив
 * (eachDayOfInterval аллоцирует Date на каждый день диапазона).
 * При start > end возвращает 0 — вызывающий код валидирует порядок дат.
 */
export function countWorkingDays(start: Date, end: Date): number {
  const last = startOfDay(end);
  let count = 0;
  for (let d = startOfDay(start); d <= last; d = addDays(d, 1)) {
    if (isWorkingDay(d)) count++;
  }
  return count;
}

/**
 * Дата N-го рабочего дня в интервале [start, end] включительно
 * или null, если рабочих дней меньше N. Обходит дни по одному
 * с ранним выходом — интервал целиком не аллоцируется.
 */
export function nthWorkingDay(start: Date, end: Date, n: number): Date | null {
  const last = startOfDay(end);
  let count = 0;
  for (let d = startOfDay(start); d <= last; d = addDays(d, 1)) {
    if (isWorkingDay(d)) {
      count++;
      if (count === n) return d;
    }
  }
  return null;
}
