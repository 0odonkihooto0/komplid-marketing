import { describe, it, expect } from 'vitest';
import { collectStrings, findUnshipped } from './not-shipped';
import * as home from '../home-data';
import * as audience from '../audience-data';
import { ROLE_SOLUTIONS } from '../solutions-data';

/**
 * Тексты продукта не обещают того, чего в приложении нет (CLAUDE.md §21).
 *
 * Раньше такая проверка стояла только на буллетах первого экрана — и «Обмен с 1С»
 * в соседнем блоке той же главной прожил на проде четыре месяца. Теперь обходятся
 * все тексты: главная, блок тарифов, страницы ролей.
 */
describe('шаблоны непоставленных функций', () => {
  it('ловят то, ради чего написаны', () => {
    expect(findUnshipped('Обмен с 1С и Гранд-Сметой')).toEqual(['обмен с 1С']);
    expect(findUnshipped('Прямая передача в ИСУП')).toEqual(['прямая передача в ИСУП']);
    expect(findUnshipped('Подпись УКЭП через КриптоПро')).toContain('квалифицированная подпись');
    expect(findUnshipped('Подписание по МЧД')).toEqual(['машиночитаемая доверенность']);
    expect(findUnshipped('Свой контур в корпоративном')).toEqual(['свой контур']);
  });

  it('пропускают честную оговорку и вопрос посетителя', () => {
    expect(findUnshipped('Обмен с 1С есть?')).toEqual([]);
    expect(findUnshipped('УКЭП и МЧД спроектированы, но пока не работают.')).toEqual([]);
    expect(findUnshipped('Прямой передачи в ИСУП нет — вы подаёте пакет сами.')).toEqual([]);
  });

  it('не срабатывают на похожее', () => {
    expect(findUnshipped('21С не учётная система')).toEqual([]);
    expect(findUnshipped('XML по схемам Минстроя для подачи в ИСУП')).toEqual([]);
    expect(findUnshipped('Справочники ФСНБ-2022')).toEqual([]);
  });
});

function expectHonest(source: string, value: unknown) {
  const offenders = collectStrings(value)
    .map((text) => ({ text, found: findUnshipped(text) }))
    .filter(({ found }) => found.length > 0);
  expect(offenders, `${source}: непоставленные функции в текстах`).toEqual([]);
}

describe('тексты сайта', () => {
  it('главная', () => {
    for (const [name, value] of Object.entries(home)) {
      if (typeof value === 'function') continue;
      expectHonest(`home-data.${name}`, value);
    }
    expectHonest('heroCounters', home.heroCounters(323));
  });

  it('блок «Для кого» и тарифы', () => {
    for (const [name, value] of Object.entries(audience)) expectHonest(`audience-data.${name}`, value);
  });

  it('страницы ролей', () => {
    expectHonest('solutions-data', ROLE_SOLUTIONS);
  });
});
