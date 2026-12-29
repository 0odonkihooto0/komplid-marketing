import { describe, it, expect } from 'vitest';
import { DESK, SECTIONS } from './data';
import { ACT_STEP, lineState } from './act-model';
import { fitPlan, monthly, rub, stopIndex, stopLabel } from './price-model';
import { screenAt, tileAt, updateFor, updatesAt } from './record-model';

describe('подбор тарифа', () => {
  const { plans, people, objects, yearOff } = SECTIONS.price;
  const name = (n: number, k: number) => fitPlan(plans, n, k)?.name;

  it('специалист: один объект — «Базовый», до пяти — «Про»', () => {
    expect(name(1, 1)).toBe('Базовый');
    expect(name(1, 5)).toBe('Про');
  });

  it('команда: тариф выбирают и люди, и объекты', () => {
    expect(name(8, 1)).toBe('Команда Старт');
    expect(name(8, 2)).toBe('Команда Рост');
    expect(name(25, 3)).toBe('Команда Рост');
    expect(name(50, 10)).toBe('Команда');
    // Одному человеку с семью объектами «Про» мал — подходит только тариф на десять объектов
    expect(name(1, 7)).toBe('Команда');
  });

  it('сверх лимитов — только «Корпоративный»', () => {
    expect(name(0, 1)).toBe('Корпоративный');
    expect(name(5, 0)).toBe('Корпоративный');
  });

  it('годовая оплата дешевле на объявленную скидку', () => {
    const team = plans.find((p) => p.id === 'team');
    expect(team && monthly(team, false, yearOff)).toBe(48000);
    expect(team && monthly(team, true, yearOff)).toBe(38400);
    expect(rub(18240.4)).toMatch(/^18\s240$/);
  });

  it('значение вне делений ползунка встаёт на последнее', () => {
    expect(stopIndex(people, 10)).toBe(people.indexOf(10));
    expect(stopIndex(objects, 999)).toBe(objects.length - 1);
  });

  it('крайнее деление подписано пределом старшего тарифа с лимитом', () => {
    expect(stopLabel(0, ['человек', 'человека', 'человек'], 50)).toBe('больше 50 человек');
    expect(stopLabel(0, ['объект', 'объекта', 'объектов'], 10)).toBe('больше 10 объектов');
    expect(stopLabel(3, ['объект', 'объекта', 'объектов'], 10)).toBe('3 объекта');
  });
});

describe('запись смены по шагам', () => {
  const { record } = DESK;

  it('до записи обновлений нет, после — журнал, график, фото и обзор', () => {
    expect(updatesAt(record, 0)).toEqual([]);
    expect(updatesAt(record, 1).map((u) => u.module).sort()).toEqual(['01', '05', '06', '11']);
    expect(updatesAt(record, 3)).toHaveLength(record.updates.length);
    expect(updateFor(record, '14', 1)).toBeUndefined();
    expect(updateFor(record, '14', 2)?.module).toBe('14');
  });

  it('плитка после обновления показывает новое значение', () => {
    expect(tileAt(record, '11', 0)?.value).toBe('47%');
    expect(tileAt(record, '11', 1)?.value).toBe('56%');
    expect(tileAt(record, '13', 3)).toEqual(tileAt(record, '13', 0));
  });

  it('в журнале запись появляется первой строкой только после записи', () => {
    const before = screenAt(DESK, '05', 0);
    const after = screenAt(DESK, '05', 1);
    expect(after?.fresh).toBe(true);
    expect(before?.fresh).toBeUndefined();
    expect(after?.rows?.[0]).toEqual(updateFor(record, '05', 1)?.row);
    expect(before?.rows).not.toContainEqual(after?.rows?.[0]);
  });

  it('график до записи отстаёт от того же графика после', () => {
    const work = (step: number) => screenAt(DESK, '11', step)?.gantt?.find((g) => g.name.startsWith('Наплавляемое'))?.done ?? 0;
    expect(work(0)).toBeLessThan(work(1));
  });
});

describe('строки подписей акта', () => {
  const { signers, waiting } = SECTIONS.people.act;
  const gap = signers.find((s) => s.gap);
  const skipped = signers.find((s) => s.skip);
  const plain = signers.find((s) => !s.gap && !s.skip);

  it('помеха держится до исправления, потом — подпись', () => {
    expect(gap && lineState(gap, ACT_STEP.draft, waiting)[0]).toBe('bad');
    expect(gap && lineState(gap, ACT_STEP.refused, waiting)[0]).toBe('bad');
    expect(gap && lineState(gap, ACT_STEP.fixed, waiting)).toEqual(['ok', gap?.fix]);
    expect(gap && lineState(gap, ACT_STEP.signed, waiting)[0]).toBe('sign');
  });

  it('остальные ждут отправки, непривлечённый проектировщик не подписывает', () => {
    expect(plain && lineState(plain, ACT_STEP.draft, waiting)).toEqual(['', waiting]);
    expect(skipped && lineState(skipped, ACT_STEP.signed, waiting)[0]).toBe('none');
  });
});
