import { describe, it, expect } from 'vitest';
import { OBJECT_MODULES, ORG_MODULES, WAITLIST_BULLETS } from './home-data';
import { findUnshipped } from './claims/not-shipped';
import { MODULES_COUNT, MODULES_LABEL } from './proof-data';

/**
 * Число модулей сайт называет в текстах («24 модуля»). Оно может молча измениться,
 * если кто-то добавит пункт, — ожидаемые значения зафиксированы здесь, чтобы это
 * решение принималось осознанно.
 */
describe('модули приложения', () => {
  it('их 24 — как пунктов меню приложения: 17 в объекте и 7 общих', () => {
    // Состав сверен с object-modules.ts и nav-registry.ts приложения 23.12.2026.
    // Меняется меню приложения — меняются оба набора и MODULES_COUNT в proof-data.ts
    expect(OBJECT_MODULES.length).toBe(17);
    expect(ORG_MODULES.length).toBe(7);
    expect(OBJECT_MODULES.length + ORG_MODULES.length).toBe(MODULES_COUNT);
    expect(MODULES_LABEL).toBe('24 модуля');
  });

  it('номера идут подряд и не повторяются', () => {
    const numbers = [...OBJECT_MODULES, ...ORG_MODULES].map((m) => m.no);
    expect(numbers).toEqual(numbers.map((_, i) => String(i + 1).padStart(2, '0')));
  });
});

describe('пункты блока раннего доступа', () => {
  it('не обещают непоставленных функций', () => {
    for (const item of WAITLIST_BULLETS) expect(findUnshipped(item)).toEqual([]);
  });
});
