/**
 * Русское согласование числа и слова: 1 свод, 2 свода, 5 сводов, 11 сводов, 21 свод.
 * forms — [одна, две, пять]: ['свод', 'свода', 'сводов'].
 */
export function plural(n: number, forms: readonly [string, string, string]): string {
  const abs = Math.abs(Math.trunc(n));
  const d = abs % 10;
  const dd = abs % 100;
  if (d === 1 && dd !== 11) return forms[0];
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return forms[1];
  return forms[2];
}

/** Число вместе со словом: «323 свода». */
export function withPlural(n: number, forms: readonly [string, string, string]): string {
  return `${n} ${plural(n, forms)}`;
}
