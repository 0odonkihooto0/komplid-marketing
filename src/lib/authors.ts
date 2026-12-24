/**
 * Авторы материалов сайта — единственное место, где записаны имя, должность и опыт.
 *
 * Сведения о человеке даёт он сам (владелец, 24.12.2026): на странице автора
 * и в разметке стоит только сказанное им — без домысленных должностей, компаний
 * и регалий (CLAUDE.md §21). Фото нет — вместо него инициалы; появится файл —
 * добавить поле `photo` и вывести его в AuthorCard и на странице автора.
 *
 * В статьях автор указывается именем во frontmatter (`author: "Вячеслав Бутримов"`);
 * тест src/lib/authors.test.ts проверяет, что имя у каждой статьи находится здесь:
 * опечатка иначе молча оставила бы статью без разметки «человек».
 */

export const SITE_URL = 'https://komplid.ru';

export interface Author {
  /** Латиница, kebab-case — адрес страницы /avtor/<slug>. Публичный, менять только с редиректом */
  slug: string;
  name: string;
  /** Имя в родительном падеже — для «Статьи <кого>» */
  nameGenitive: string;
  initials: string;
  /** Должность одной строкой — для подписи под именем */
  role: string;
  /** Должность без названия компании — для поля jobTitle в разметке */
  jobTitle: string;
  experience: string;
  /** Одна фраза для карточки под статьёй */
  lead: string;
  /** Абзацы страницы автора */
  bio: readonly string[];
  /** О чём пишет — идёт в knowsAbout разметки и на страницу */
  topics: readonly string[];
}

export const AUTHORS: readonly Author[] = [
  {
    slug: 'vyacheslav-butrimov',
    name: 'Вячеслав Бутримов',
    nameGenitive: 'Вячеслава Бутримова',
    initials: 'ВБ',
    role: 'Основатель «Комплид»',
    jobTitle: 'Основатель',
    experience: 'Более 10 лет в строительстве',
    lead: 'Основатель «Комплид». В строительстве более 10 лет.',
    bio: [
      'Вячеслав Бутримов — основатель «Комплид», системы для исполнительной документации, журналов работ и смет. В строительстве более 10 лет.',
      'На сайте пишет о том, с чем на объекте сталкиваются каждый день: как оформить акт скрытых работ, вести общий журнал, закрыть месяц по КС-2 и КС-3 и не получить пакет документов обратно.',
    ],
    topics: [
      'Исполнительная документация',
      'Общий журнал работ',
      'КС-2 и КС-3',
      'Электронная подпись в строительстве',
    ],
  },
];

/** Автор по умолчанию — для новых статей. */
export const DEFAULT_AUTHOR: Author = AUTHORS[0]!;

/** Автор по значению из frontmatter: по имени или по слагу. */
export function findAuthor(value: string | undefined): Author | undefined {
  if (!value) return undefined;
  const key = value.trim().toLowerCase();
  return AUTHORS.find((a) => a.slug === key || a.name.toLowerCase() === key);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((a) => a.slug === slug);
}

/** Путь страницы автора. */
export function authorPath(author: Author): string {
  return `/avtor/${author.slug}`;
}

export function authorUrl(author: Author): string {
  return `${SITE_URL}${authorPath(author)}`;
}

/**
 * Узел «человек» для JSON-LD. Один и тот же `@id` стоит в разметке статьи,
 * страницы автора и организации — поисковик склеивает их в одну сущность.
 */
export function authorPersonNode(author: Author): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': `${authorUrl(author)}#person`,
    name: author.name,
    url: authorUrl(author),
    jobTitle: author.jobTitle,
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Комплид',
    },
  };
}
