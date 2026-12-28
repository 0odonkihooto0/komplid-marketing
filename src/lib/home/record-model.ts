/**
 * Что показывают окна блока «Записали один раз, увидели все» на каждом шаге.
 *
 * Шаги: 0 — до записи, 1 — смена записана, 2 — вызван стройконтроль, 3 — создан акт.
 * Связи только те, что есть в приложении (сверено по коду 25.12.2026,
 * docs/memory/home-hero.md): сами меняются журнал, график, фото и уведомления;
 * вызов стройконтроля и акт — по нажатию. Склад, деньги и КС-2 от записи не меняются.
 */
import type { AppModule, DeskData, RecordTile, RecordUpdate } from './types';

type Record_ = DeskData['record'];

/** Процент выполнения работы в графике до записи смены (после — значение из данных) */
const GANTT_DONE_BEFORE = 47;
const GANTT_WORK = 'Наплавляемое';
/** Модуль, в таблице которого первой строкой стоит сама запись смены */
const JOURNAL = '05';

/** Обновление, которое уже дошло до модуля к этому шагу */
export function updateFor(record: Record_, id: string, step: number): RecordUpdate | undefined {
  return record.updates.find((u) => u.module === id && u.step <= step);
}

/** Обновления, видимые на шаге, — для списка на телефоне */
export function updatesAt(record: Record_, step: number): RecordUpdate[] {
  return record.updates.filter((u) => u.step <= step);
}

/** Содержимое плитки: после обновления поверх исходного ложится `after` */
export function tileAt(record: Record_, id: string, step: number): Omit<RecordTile, 'after'> | undefined {
  const base = record.tiles[id];
  if (!base) return undefined;
  const { after, ...rest } = base;
  return updateFor(record, id, step) ? { ...rest, ...after } : rest;
}

/** Экран модуля до или после записи: новая строка встаёт в таблице первой */
export function screenAt(desk: DeskData, id: string, step: number): AppModule | undefined {
  const source = desk.modules.find((m) => m.id === id);
  if (!source) return undefined;
  const screen: AppModule = { ...source };
  const update = updateFor(desk.record, id, step);
  const before = desk.record.before[id];

  if (!update && before && screen.kpi?.[0]) {
    const [first, ...rest] = screen.kpi;
    screen.kpi = [[first[0], before, first[2]], ...rest];
    screen.gantt = screen.gantt?.map((g) => (g.name.startsWith(GANTT_WORK) ? { ...g, done: GANTT_DONE_BEFORE } : g));
  }
  // В данных журнала запись смены уже стоит первой строкой — до записи её нет
  if (id === JOURNAL) screen.rows = screen.rows?.slice(1);
  if (update?.row) {
    screen.rows = [update.row, ...(screen.rows ?? [])].slice(0, 4);
    screen.fresh = true;
  }
  return screen;
}
