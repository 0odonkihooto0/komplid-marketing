import { NORMATIV_COUNT } from '@/lib/proof-data';

/**
 * Навигация сайта — один источник на шапку и мобильное меню.
 *
 * Две группы (решение владельца 28.12.2026):
 * слева — продукт, разделы главной; справа, у почты, — открытое всем: разделы,
 * которые приводят людей из поиска и работают без регистрации. Шапка общая для
 * всех страниц, поэтому нормативы видны с первого экрана любой из них.
 *
 * Ссылки добавляются только на существующие страницы: пункт меню в 404 хуже,
 * чем его отсутствие.
 */
export interface NavLink {
  href: string;
  label: string;
  /** Число рядом с пунктом — только проверяемое (CLAUDE.md §21) */
  count?: number;
  /** Пункт-указатель на остальные разделы: на узкой шапке прячется первым */
  more?: boolean;
}

export const PRODUCT_LINKS: readonly NavLink[] = [
  { href: '/#stages', label: 'Этапы' },
  { href: '/#org', label: 'Компания' },
  { href: '/#roles', label: 'Роли' },
  { href: '/#price', label: 'Цены' },
];

export const FREE_LINKS: readonly NavLink[] = [
  { href: '/normativ', label: 'Нормативы', count: NORMATIV_COUNT },
  { href: '/kalkulyator', label: 'Калькуляторы' },
  { href: '/shablony', label: 'Шаблоны' },
  { href: '/blog', label: 'Блог' },
  // Ведёт к полке на главной: там формы, словарь и схемы XML
  { href: '/#free', label: 'Ещё', more: true },
];

/** Мобильное меню: всё одним списком, вместо «Ещё» — сами разделы */
export const MOBILE_LINKS: readonly NavLink[] = [
  ...PRODUCT_LINKS,
  ...FREE_LINKS.filter((link) => !link.more),
  { href: '/formy', label: 'Формы ИД' },
  { href: '/glossariy', label: 'Словарь' },
  { href: '/isup', label: 'Схемы XML' },
];
