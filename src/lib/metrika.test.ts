import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  METRIKA_GOALS,
  isMetrikaGoal,
  metrikaCounterId,
  reachGoal,
  trackPageview,
} from './metrika';

type YmCall = unknown[];

/** Подменяет window и номер счётчика на время теста; возвращает журнал вызовов ym. */
function withCounter(id: string | undefined): YmCall[] {
  const calls: YmCall[] = [];
  vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', id ?? '');
  vi.stubGlobal('window', {
    ym: (...args: unknown[]) => {
      calls.push(args);
    },
  });
  return calls;
}

beforeEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('metrikaCounterId', () => {
  it('возвращает число, когда счётчик задан', () => {
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', '12345678');
    expect(metrikaCounterId()).toBe(12345678);
  });

  it('не выдумывает счётчик из пустой или мусорной переменной', () => {
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', '');
    expect(metrikaCounterId()).toBeNull();
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', 'abc');
    expect(metrikaCounterId()).toBeNull();
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', '-5');
    expect(metrikaCounterId()).toBeNull();
  });
});

describe('isMetrikaGoal', () => {
  it('узнаёт цели из списка', () => {
    for (const goal of Object.keys(METRIKA_GOALS)) expect(isMetrikaGoal(goal)).toBe(true);
  });

  it('не пропускает чужие строки — атрибут data-goal приходит из разметки', () => {
    expect(isMetrikaGoal('toString')).toBe(false);
    expect(isMetrikaGoal('constructor')).toBe(false);
    expect(isMetrikaGoal('')).toBe(false);
    expect(isMetrikaGoal(undefined)).toBe(false);
    expect(isMetrikaGoal(null)).toBe(false);
  });
});

describe('reachGoal', () => {
  it('отправляет цель с номером счётчика', () => {
    const calls = withCounter('777');
    reachGoal('waitlist_submit');
    expect(calls).toEqual([[777, 'reachGoal', 'waitlist_submit']]);
  });

  it('передаёт параметры визита, если они есть', () => {
    const calls = withCounter('777');
    reachGoal('template_download', { template: 'aosr' });
    expect(calls).toEqual([[777, 'reachGoal', 'template_download', { template: 'aosr' }]]);
  });

  it('молчит без счётчика — локальная разработка не шлёт события', () => {
    const calls = withCounter(undefined);
    reachGoal('waitlist_submit');
    expect(calls).toEqual([]);
  });

  it('не падает, если счётчик заблокирован и ym не существует', () => {
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', '777');
    vi.stubGlobal('window', {});
    expect(() => reachGoal('waitlist_submit')).not.toThrow();
  });

  it('не роняет страницу, если сам ym бросает исключение', () => {
    vi.stubEnv('NEXT_PUBLIC_YANDEX_METRIKA_ID', '777');
    vi.stubGlobal('window', {
      ym: () => {
        throw new Error('сбой tag.js');
      },
    });
    expect(() => reachGoal('waitlist_submit')).not.toThrow();
  });
});

describe('trackPageview', () => {
  it('отправляет просмотр с адресом и страницей-источником', () => {
    const calls = withCounter('777');
    trackPageview('https://komplid.ru/blog', 'https://komplid.ru/');
    expect(calls).toEqual([[777, 'hit', 'https://komplid.ru/blog', { referer: 'https://komplid.ru/' }]]);
  });
});

describe('идентификаторы целей', () => {
  it('латиницей в нижнем регистре — их вводят руками в кабинете Метрики', () => {
    for (const goal of Object.keys(METRIKA_GOALS)) expect(goal).toMatch(/^[a-z][a-z0-9_]*$/);
  });
});
