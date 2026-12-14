import { describe, it, expect } from 'vitest';
import { plural, withPlural } from './plural';

const SVOD = ['свод', 'свода', 'сводов'] as const;

describe('plural', () => {
  it('одна форма — 1, 21, 101', () => {
    for (const n of [1, 21, 101]) expect(plural(n, SVOD)).toBe('свод');
  });
  it('вторая — 2–4, 22–24, 323', () => {
    for (const n of [2, 3, 4, 22, 24, 323]) expect(plural(n, SVOD)).toBe('свода');
  });
  it('третья — 0, 5–20, 11–14, 111', () => {
    for (const n of [0, 5, 10, 11, 12, 14, 20, 111]) expect(plural(n, SVOD)).toBe('сводов');
  });
  it('число вместе со словом', () => {
    expect(withPlural(22, ['расчёт', 'расчёта', 'расчётов'])).toBe('22 расчёта');
  });
});
