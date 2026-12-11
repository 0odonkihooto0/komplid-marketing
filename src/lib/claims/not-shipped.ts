/**
 * Функции, которых в приложении нет, — общий список для тестов честности
 * (CLAUDE.md §21). Сверено с кодом приложения 11.12.2026:
 * docs/memory/app-feature-reality.md.
 *
 * Здесь только то, о чём сайт однажды уже соврал или мог соврать. Заявлять эти
 * функции можно лишь в явном блоке «в разработке» — такие тексты тест обходит
 * по списку исключений у себя.
 *
 * В JS-регулярках \w и \b не знают кириллицы, поэтому границы слов заданы явно.
 */
const NOT_LETTER_BEFORE = '(?<![0-9A-Za-zА-Яа-яЁё])';
const NOT_LETTER_AFTER = '(?![A-Za-zА-Яа-яЁё])';

export const NOT_SHIPPED: ReadonlyArray<{ pattern: RegExp; what: string }> = [
  { pattern: /УКЭП|КриптоПро/i, what: 'квалифицированная подпись' },
  { pattern: new RegExp(`${NOT_LETTER_BEFORE}МЧД${NOT_LETTER_AFTER}`), what: 'машиночитаемая доверенность' },
  { pattern: /машиночитаем/i, what: 'машиночитаемая доверенность' },
  { pattern: /ФГИС ЦС/i, what: 'живое обращение к ФГИС ЦС' },
  { pattern: new RegExp(`${NOT_LETTER_BEFORE}1С${NOT_LETTER_AFTER}`), what: 'обмен с 1С' },
  { pattern: /прям[а-яё]* (?:передач|интеграц|выгрузк)[а-яё]* в ИСУП/i, what: 'прямая передача в ИСУП' },
  { pattern: /(?:передач|интеграц)[а-яё]* с ИСУП/i, what: 'интеграция с ИСУП' },
  { pattern: /свой контур|выделенн[а-яё]* контур|on-?premise/i, what: 'свой контур' },
];

/**
 * Оговорка, а не обещание: вопрос посетителя («Обмен с 1С есть?») или прямое
 * указание, что функция не работает. Такой текст называть непоставленное может —
 * именно так сайт честно отвечает на вопрос о ней.
 */
const DISCLOSURE =
  /\?\s*$|пока не|не работа|не поддерж|в разработке|спроектирован|сроков не обещаем|нет прям|(?:передач|интеграц|обмен)[а-яё]*[^.?!]{0,40}\sнет(?![а-яё])/i;

/** Какие непоставленные функции текст обещает — пустой список, если никаких. */
export function findUnshipped(text: string): string[] {
  if (DISCLOSURE.test(text)) return [];
  return NOT_SHIPPED.filter(({ pattern }) => pattern.test(text)).map(({ what }) => what);
}

/** Все строки внутри значения: объекты и массивы обходятся рекурсивно. */
export function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) collectStrings(item, out);
  else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectStrings(item, out);
  }
  return out;
}
