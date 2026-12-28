import { describe, it, expect } from 'vitest';
import { collectStrings, findUnshipped } from './not-shipped';
import * as home from '../home-data';
import * as audience from '../audience-data';
import { DESK, HOME_COPY, SECTIONS } from '../home/data';
import { ROLE_SOLUTIONS } from '../solutions-data';
import { DOC_FORMS } from '../formy-data';
import { GLOSSARY_TERMS } from '../glossariy-data';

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
  });

  it('главная: экраны макета, этапы и блоки страницы', () => {
    expectHonest('home/copy', HOME_COPY);
    expectHonest('home/desk', DESK);
    // «В разработке» и строка «Скоро» у тарифа — явно помеченное «ещё нет»: проверяются ниже
    const { fair, price, ...rest } = SECTIONS;
    expectHonest('home/sections', rest);
    expectHonest('home/sections.fair', { ...fair, soon: undefined });
    expectHonest('home/sections.price', { ...price, plans: price.plans.map(({ soon: _soon, ...plan }) => plan) });
  });

  it('главная: непоставленное стоит только в «В разработке» и в строке «Скоро»', () => {
    const soon = SECTIONS.fair.soon.items.map(([name]) => name);
    // Колонка «В разработке» называет именно то, что шаблоны считают непоставленным
    expect(soon.filter((name) => findUnshipped(name).length > 0).length).toBeGreaterThanOrEqual(2);
    const now = SECTIONS.fair.now.items.map(([name]) => name);
    for (const name of soon) expect(now, `«${name}» стоит и в работающем, и в разработке`).not.toContain(name);
    // Строка «Скоро» есть только у безлимитного тарифа
    expect(SECTIONS.price.plans.filter((p) => p.soon).map((p) => p.id)).toEqual(['corp']);
  });

  it('блок «Для кого» и тарифы', () => {
    for (const [name, value] of Object.entries(audience)) {
      // Список «Скоро» в тарифах — явно помеченное «ещё нет»: его проверяет тест ниже
      const checked = name === 'TARIFFS' ? audience.TARIFFS.map(({ soon: _soon, ...rest }) => rest) : value;
      expectHonest(`audience-data.${name}`, checked);
    }
  });

  it('«Скоро» в тарифах — только непоставленное и отдельно от работающего', () => {
    const withSoon = audience.TARIFFS.filter((t) => t.soon);
    expect(withSoon.map((t) => t.name)).toEqual(['Корпоративный']);
    for (const tariff of withSoon) {
      for (const item of tariff.soon ?? []) {
        // Пункт «Скоро» не дублируется галочкой в списке работающего
        expect(tariff.items, `${tariff.name}: «${item}» стоит и в «Скоро», и в работающем`).not.toContain(item);
      }
    }
    // Прямая передача в ИСУП — именно то, что шаблоны считают непоставленным
    expect(findUnshipped('Прямая передача в ИСУП')).not.toEqual([]);
  });

  it('страницы ролей', () => {
    expectHonest('solutions-data', ROLE_SOLUTIONS);
  });
});

/**
 * «Примерные доли» без источника — то, на чём сайт уже обжёгся: в формах ИД
 * и разборах пунктов СП до 11.12.2026 стояли «~40% возвратов» — оценка автора
 * прототипа, показанная как статистика (CLAUDE.md §21).
 */
describe('примерные доли без источника', () => {
  const APPROX_SHARE = /[~≈]\s?\d+\s?%|около \d+\s?%|примерно \d+\s?%/i;

  it('нет в формах ИД, глоссарии, на главной и в тарифах', () => {
    const texts = collectStrings([DOC_FORMS, GLOSSARY_TERMS, Object.values(audience), HOME_COPY, SECTIONS]);
    for (const value of Object.values(home)) {
      if (typeof value !== 'function') collectStrings(value, texts);
    }
    expect(texts.filter((text) => APPROX_SHARE.test(text))).toEqual([]);
  });
});

describe('тексты форм и глоссария', () => {
  it('не обещают непоставленных функций', () => {
    expectHonest('formy-data', DOC_FORMS);
    expectHonest('glossariy-data', GLOSSARY_TERMS);
  });
});
