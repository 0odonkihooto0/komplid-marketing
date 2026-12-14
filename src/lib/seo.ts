import type { Metadata } from 'next';

/**
 * Заголовки и описания страниц в пределах, которые поисковик показывает целиком.
 *
 * Корневой layout дописывает к заголовку « | Комплид». У длинных заголовков
 * из-за этого обрезалась не марка, а смысл: «Акт освидетельствования скрытых
 * работ (АОСР) — кто подписывает и когда оформляется | Комплид» — 92 знака
 * при видимых ~60. Правило одно на весь сайт: запрос — в начале, марка — в конце
 * и только если помещается.
 */

/** Сколько знаков заголовка поисковик показывает без обрезки. */
export const TITLE_LIMIT = 60;

/** Сколько знаков описания помещается в сниппет. */
export const DESCRIPTION_LIMIT = 160;

/** Суффикс, который добавляет title.template корневого layout. */
export const BRAND_SUFFIX = ' | Комплид';

/**
 * Заголовок страницы: с маркой, если вместе с ней он укладывается в предел,
 * и без неё — если нет. Возвращает значение для `metadata.title`.
 */
export function seoTitle(base: string): NonNullable<Metadata['title']> {
  const clean = base.replace(/\s+/g, ' ').trim();
  return clean.length + BRAND_SUFFIX.length <= TITLE_LIMIT ? clean : { absolute: clean };
}

/** Заголовок целиком — так, как он встанет в `<title>`. Для разметки и тестов. */
export function fullTitle(base: string): string {
  const clean = base.replace(/\s+/g, ' ').trim();
  return clean.length + BRAND_SUFFIX.length <= TITLE_LIMIT ? `${clean}${BRAND_SUFFIX}` : clean;
}

/**
 * Описание в пределах сниппета. Длинный текст обрезается по границе предложения,
 * а если первое предложение само длиннее предела — по слову, с многоточием.
 * Короткий возвращается как есть.
 */
export function seoDescription(text: string, limit: number = DESCRIPTION_LIMIT): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;

  // Последняя граница предложения, которая ещё помещается
  const head = clean.slice(0, limit + 1);
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  if (sentenceEnd >= limit * 0.55) return clean.slice(0, sentenceEnd + 1);

  const cut = clean.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const body = (lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.:;—–-]+$/, '');
  return `${body}…`;
}

/**
 * Первый из вариантов заголовка, который помещается в предел; если не помещается
 * ни один — самый короткий. Варианты передаются от полного к краткому: так
 * длинное название документа («Акт освидетельствования участков сетей…») теряет
 * хвост вроде «: что это», а не обрезается поисковиком посередине.
 */
export function fitTitle(candidates: readonly string[]): string {
  const clean = candidates.map((c) => c.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (clean.length === 0) return '';
  return clean.find((c) => c.length <= TITLE_LIMIT) ?? clean.reduce((a, b) => (b.length < a.length ? b : a));
}
