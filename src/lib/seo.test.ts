import { describe, it, expect } from 'vitest';
import {
  BRAND_SUFFIX,
  DESCRIPTION_LIMIT,
  TITLE_LIMIT,
  fitTitle,
  fullTitle,
  seoDescription,
  seoTitle,
} from './seo';

describe('seoTitle', () => {
  it('короткий заголовок оставляет шаблону layout — марка допишется сама', () => {
    expect(seoTitle('Шаблон АОСР 2026 — бланк')).toBe('Шаблон АОСР 2026 — бланк');
  });

  it('длинный отдаёт без марки, чтобы обрезался не смысл', () => {
    const long = 'Акт освидетельствования скрытых работ (АОСР) — кто подписывает';
    expect(seoTitle(long)).toEqual({ absolute: long });
  });

  it('граница — ровно предел вместе с маркой', () => {
    const fits = 'а'.repeat(TITLE_LIMIT - BRAND_SUFFIX.length);
    expect(seoTitle(fits)).toBe(fits);
    expect(seoTitle(`${fits}б`)).toEqual({ absolute: `${fits}б` });
  });

  it('схлопывает лишние пробелы', () => {
    expect(seoTitle('  Блог   о   стройке ')).toBe('Блог о стройке');
  });
});

describe('fullTitle', () => {
  it('совпадает с тем, что окажется в <title>', () => {
    expect(fullTitle('Блог')).toBe('Блог | Комплид');
    const long = 'я'.repeat(TITLE_LIMIT);
    expect(fullTitle(long)).toBe(long);
  });
});

describe('seoDescription', () => {
  it('короткий текст не трогает', () => {
    expect(seoDescription('Бесплатный шаблон АОСР.')).toBe('Бесплатный шаблон АОСР.');
  });

  it('длинный обрезает по границе предложения', () => {
    const first = 'Калькулятор считает объём бетона для плиты, ленты и колонны с запасом на потери и выдаёт количество миксеров.';
    const text = `${first} Второе предложение уже не помещается в сниппет и должно быть отброшено целиком без следа.`;
    expect(seoDescription(text)).toBe(first);
  });

  it('одно длинное предложение режет по слову и ставит многоточие', () => {
    const text = `${'слово '.repeat(40)}конец`;
    const result = seoDescription(text);
    expect(result.length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
    expect(result.endsWith('…')).toBe(true);
    expect(result).not.toMatch(/\s…$/);
  });

  it('никогда не выходит за предел', () => {
    const samples = ['а'.repeat(500), 'Коротко. ' + 'б'.repeat(300), 'В. '.repeat(200)];
    for (const sample of samples) {
      expect(seoDescription(sample).length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
    }
  });
});

describe('fitTitle', () => {
  it('берёт первый вариант, который помещается', () => {
    expect(fitTitle(['я'.repeat(70), 'Короткий', 'Ещё короче'])).toBe('Короткий');
  });

  it('если не помещается ни один — самый короткий', () => {
    expect(fitTitle(['я'.repeat(80), 'я'.repeat(70)])).toBe('я'.repeat(70));
  });
});
