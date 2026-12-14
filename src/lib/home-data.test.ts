import { describe, it, expect } from 'vitest';
import {
  STAGES,
  SPACE_ROLES,
  ORG_ROLES,
  OBJECT_MODULES,
  ORG_MODULES,
  HERO_COPY,
  HERO_FACTS,
  HERO_STEPS,
  heroCounters,
} from './home-data';
import { findUnshipped } from './claims/not-shipped';

/** Правило честности (CLAUDE.md §21) — общий список в src/lib/claims/not-shipped.ts. */
function expectNoUnshipped(text: string) {
  expect(findUnshipped(text)).toEqual([]);
}

/**
 * Числа, которые сайт называет в тексте секций («5 этапов», «10 ролей»,
 * «8 сторон», «21 модуль»), берутся из наборов данных. Они могут молча
 * измениться, если кто-то добавит роль или этап, — ожидаемые значения
 * зафиксированы здесь, чтобы это решение принималось осознанно.
 */
describe('числа, которые сайт называет в тексте', () => {
  it('этапы, роли и стороны', () => {
    expect(STAGES.length).toBe(5);
    expect(SPACE_ROLES.length).toBe(10);
    expect(ORG_ROLES.length).toBe(8);
  });

  it('модулей 21 — в двух контурах', () => {
    expect(OBJECT_MODULES.length + ORG_MODULES.length).toBe(21);
  });
});

describe('счётчики первого экрана', () => {
  const counters = heroCounters(323);

  it('их четыре, у каждого есть значение и подпись', () => {
    expect(counters).toHaveLength(4);
    for (const counter of counters) {
      expect(counter.value.trim().length).toBeGreaterThan(0);
      expect(counter.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('число документов приходит из реестра, а не вписано руками', () => {
    expect(heroCounters(7)[0]?.value).toBe('7');
    expect(counters[0]?.value).toBe('323');
  });

  it('число модулей сходится с наборами двух контуров', () => {
    expect(counters[1]?.value).toBe(String(OBJECT_MODULES.length + ORG_MODULES.length));
  });

  it('не обещают непоставленных функций', () => {
    for (const counter of counters) expectNoUnshipped(`${counter.value} ${counter.label}`);
  });
});

describe('тексты первого экрана', () => {
  it('заголовок называет предмет — исполнительную документацию', () => {
    // H1 без слов, по которым сайт ищут, уже был: «Вся стройка на одном столе»
    expect(HERO_COPY.title).toMatch(/исполнительн[а-яё]+ документаци/i);
  });

  it('заголовок умещается в сниппет и не превращается в абзац', () => {
    expect(HERO_COPY.title.length).toBeLessThanOrEqual(70);
  });

  it('фактов под кнопками три — не список на пол-экрана', () => {
    expect(HERO_FACTS).toHaveLength(3);
  });

  it('шагов цепочки три, по числу кадров телефона', () => {
    expect(HERO_STEPS).toHaveLength(3);
    expect(HERO_STEPS.map((step) => step.no)).toEqual(['01', '02', '03']);
  });

  it('не обещают непоставленных функций', () => {
    expectNoUnshipped(HERO_COPY.title);
    expectNoUnshipped(HERO_COPY.subtitle);
    for (const fact of HERO_FACTS) expectNoUnshipped(fact);
    for (const step of HERO_STEPS) expectNoUnshipped(`${step.label} ${step.caption}`);
  });
});
