import { plural } from '../plural';
import type { Plan } from './types';

/**
 * Первый тариф, в который помещаются и люди, и объекты. Ноль в запросе значит
 * «больше, чем в старшем тарифе с пределом» — подходит только безлимитный.
 * Лимиты — как в приложении (docs/memory/app-plans-and-prices.md).
 */
export function fitPlan(plans: readonly Plan[], people: number, objects: number): Plan | undefined {
  return (
    plans.find(
      (p) => (p.seats === 0 || (people > 0 && p.seats >= people)) && (p.objects === 0 || (objects > 0 && p.objects >= objects)),
    ) ?? plans[plans.length - 1]
  );
}

/** Цена за месяц: при оплате за год — со скидкой */
export function monthly(plan: Plan, year: boolean, yearOff: number): number {
  return plan.price * (year ? 1 - yearOff / 100 : 1);
}

/** «12 000» — рубли с разделителем разрядов */
export function rub(amount: number): string {
  return Math.round(amount).toLocaleString('ru-RU');
}

/**
 * «8 человек», «больше 50 человек» — подпись над ползунком. Ноль — крайнее деление:
 * больше, чем `max`, предел старшего тарифа с лимитом (число берётся из данных, а не текстом).
 */
export function stopLabel(value: number, forms: readonly [string, string, string], max: number): string {
  return value ? `${value} ${plural(value, forms)}` : `больше ${max} ${plural(max, forms)}`;
}

/** Деление ползунка, на котором стоит значение; нет такого — последнее («больше») */
export function stopIndex(stops: readonly number[], value: number): number {
  const index = stops.indexOf(value);
  return index < 0 ? stops.length - 1 : index;
}
