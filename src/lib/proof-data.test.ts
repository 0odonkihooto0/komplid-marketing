import { describe, expect, it } from 'vitest';
import { getAllNormativDocs } from './normativ-data';
import { NORMATIV_COUNT, NORMATIV_SVODOV, NORMATIV_SVODOV_GENITIVE, svodWord } from './proof-data';

describe('число сводов правил на сайте', () => {
  it('совпадает с реестром корпуса', async () => {
    // Упал после публикации корпуса — поправьте NORMATIV_COUNT в proof-data.ts:
    // число стоит в текстах главной, тарифов и раздела нормативов
    const docs = await getAllNormativDocs();
    expect(NORMATIV_COUNT).toBe(docs.length);
  });

  it('в реестре только своды правил — о ГОСТах на сайте не заявляем', async () => {
    const docs = await getAllNormativDocs();
    expect(docs.filter((d) => !d.designation.startsWith('СП '))).toEqual([]);
  });

  it('согласует слово с числом', () => {
    expect(svodWord(1)).toBe('свод правил');
    expect(svodWord(323)).toBe('свода правил');
    expect(svodWord(349)).toBe('сводов правил');
    expect(NORMATIV_SVODOV.startsWith(`${NORMATIV_COUNT} `)).toBe(true);
    expect(NORMATIV_SVODOV_GENITIVE.startsWith(`${NORMATIV_COUNT} свод`)).toBe(true);
  });
});
