/**
 * Данные главной страницы — типизированный вход в JSON.
 *
 * Правило §21: в данных только то, что работает в приложении. Объект, люди и цифры
 * на экранах макета вымышлены, поэтому рядом с каждым макетом стоит подпись «пример».
 * Что сверено по коду приложения — docs/memory/app-feature-reality.md,
 * roles-reality.md, app-global-screens.md.
 */
import deskJson from './desk-data.json';
import sectionsJson from './sections-data.json';
import type { DeskData, SectionsData } from './types';

// JSON выводится как массивы объединений, а не кортежи — отсюда приведение через unknown.
// Форму данных держит тест data.test.ts.
export const DESK = deskJson as unknown as DeskData;
export const SECTIONS = sectionsJson as unknown as SectionsData;

/** Тексты первого экрана и блока «одна запись» — те же строки стоят в эталоне дизайна */
export const HOME_COPY = {
  title: 'Вся стройка на одном столе',
  lead: '«Комплид» — система управления строительством от сметы до сдачи объекта. Смета, график, журнал, акты и деньги сходятся в одном окне.',
  sit: 'Сесть за компьютер',
  back: 'Вернуться к столу',
  example: 'Объект и цифры на экранах — пример.',
  recordTitle: 'Записали один раз, увидели все',
  recordLead:
    'Прораб отметил смену с телефона, и запись сама попала в журнал, график и фото. Второй раз её никто не набирает.',
} as const;
