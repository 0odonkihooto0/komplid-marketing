import { afterEach, describe, it, expect, vi } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { PRELAUNCH_WORDS } from './claims/prelaunch-words';
import {
  seatsPhrase,
  globalCtaHref,
  shouldShowSeats,
  BETA_SEATS_TOTAL,
  SEATS_COUNTER_MIN_TAKEN,
  WAITLIST_ANCHOR,
  WAITLIST_MODE,
} from './waitlist';

describe('seatsPhrase', () => {
  it('склоняет единственное число', () => {
    expect(seatsPhrase(1)).toBe('1 место');
    expect(seatsPhrase(21)).toBe('21 место');
    expect(seatsPhrase(101)).toBe('101 место');
  });

  it('склоняет от двух до четырёх', () => {
    expect(seatsPhrase(2)).toBe('2 места');
    expect(seatsPhrase(3)).toBe('3 места');
    expect(seatsPhrase(24)).toBe('24 места');
  });

  it('склоняет множественное число', () => {
    expect(seatsPhrase(0)).toBe('0 мест');
    expect(seatsPhrase(5)).toBe('5 мест');
    expect(seatsPhrase(100)).toBe('100 мест');
  });

  it('обрабатывает исключения второго десятка', () => {
    // 11–14 всегда «мест», хотя последняя цифра говорит об обратном
    expect(seatsPhrase(11)).toBe('11 мест');
    expect(seatsPhrase(12)).toBe('12 мест');
    expect(seatsPhrase(13)).toBe('13 мест');
    expect(seatsPhrase(14)).toBe('14 мест');
    expect(seatsPhrase(111)).toBe('111 мест');
  });
});

/**
 * Остаток мест честен всегда, но показывать его рано — значит сообщать, что
 * заявок мало. Порог один на весь сайт; тест держит его границы.
 */
describe('shouldShowSeats', () => {
  it('молчит, пока занято меньше порога', () => {
    expect(shouldShowSeats(BETA_SEATS_TOTAL)).toBe(false);
    expect(shouldShowSeats(91)).toBe(false);
    expect(shouldShowSeats(BETA_SEATS_TOTAL - SEATS_COUNTER_MIN_TAKEN + 1)).toBe(false);
  });

  it('показывает остаток с порога и до последнего места', () => {
    expect(shouldShowSeats(BETA_SEATS_TOTAL - SEATS_COUNTER_MIN_TAKEN)).toBe(true);
    expect(shouldShowSeats(1)).toBe(true);
  });

  it('не обещает мест, когда их не осталось', () => {
    expect(shouldShowSeats(0)).toBe(false);
  });
});

describe('globalCtaHref', () => {
  it('до запуска ведёт на главную с якорем, а не на локальный', () => {
    // Локальный якорь ставит сама форма, поэтому на странице без неё он мёртв
    expect(globalCtaHref('https://app.komplid.ru/signup')).toBe(`/${WAITLIST_ANCHOR}`);
    expect(WAITLIST_ANCHOR.startsWith('#')).toBe(true);
  });
});

/**
 * Кнопка раннего доступа стоит в шапке, то есть на каждой странице сайта,
 * а якорь для неё создаёт форма. Страница без формы = молча неработающая кнопка;
 * ровно так и было на блоге, шаблонах и нормативах до 23.08.2026.
 *
 * Поэтому список страниц-исключений задан явно: новая страница без формы уронит
 * прогон, и решение «а кнопка тут куда ведёт?» придётся принять осознанно.
 */
describe('форма раннего доступа на страницах', () => {
  const APP_DIR = path.join(process.cwd(), 'src/app');

  /** Юридические страницы намеренно строгие: там только текст документа. */
  const WITHOUT_FORM = ['legal/oferta', 'legal/privacy', 'legal/terms'];

  /** Компоненты, каждый из которых рендерит форму с якорем. */
  const FORM_COMPONENTS = ['WaitlistSection', 'BetaCtaSection', 'RoleSolutionPage'];

  function pages(dir: string, prefix = ''): Array<{ route: string; file: string }> {
    const found: Array<{ route: string; file: string }> = [];
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) {
        if (entry === 'api') continue;
        found.push(...pages(full, prefix ? `${prefix}/${entry}` : entry));
      } else if (entry === 'page.tsx') {
        found.push({ route: prefix, file: full });
      }
    }
    return found;
  }

  it.runIf(WAITLIST_MODE)('есть везде, кроме явных исключений', () => {
    const missing = pages(APP_DIR)
      .filter(({ file }) => {
        const src = readFileSync(file, 'utf8');
        return !FORM_COMPONENTS.some((name) => src.includes(name));
      })
      .map(({ route }) => route);

    expect(missing.sort()).toEqual(WITHOUT_FORM.sort());
  });
});

/**
 * После запуска. Флаг читается при загрузке модуля, поэтому режим проверяется
 * на заново загруженном модуле с подменённой переменной.
 */
describe('после запуска (NEXT_PUBLIC_WAITLIST_MODE=0)', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('кнопки ведут на регистрацию с метками страницы и зовут попробовать', async () => {
    vi.stubEnv('NEXT_PUBLIC_WAITLIST_MODE', '0');
    vi.resetModules();
    const live = await import('./waitlist');
    expect(live.WAITLIST_MODE).toBe(false);
    expect(live.primaryCtaHref(live.signupHref('home'))).toBe(
      'https://app.komplid.ru/signup?utm_source=komplid_ru&utm_medium=organic&utm_campaign=home',
    );
    expect(live.globalCtaHref(live.signupHref('home'))).toContain('app.komplid.ru/signup');
    expect(live.primaryCtaLabel('Попробовать бесплатно')).toBe('Попробовать бесплатно');
  });

  it('каждый текст про ранний доступ или бету стоит под проверкой режима', () => {
    // Слова раннего доступа без проверки WAITLIST_MODE остаются на сайте и после запуска.
    // Проверяется каждая строка и каждое обращение к офферу, а не файл целиком: файл
    // с флагом в одном месте и забытой фразой в другом сторож «по файлу» пропускал
    // (так прошли «До запуска приложения оплата не принимается» и «открываем по очереди»).
    // Тексты в JSON главной держит парами «…Live» тест src/lib/home/data.test.ts,
    // статьи и шаблоны в content/ правятся руками (docs/memory/launch-day-checklist.md).
    const offenders = sources(path.join(process.cwd(), 'src'))
      .filter(({ name }) => !ALLOWED.includes(name))
      .flatMap(({ file, name }) => unguarded(file).map((text) => `${name}: ${text}`));
    expect(offenders).toEqual([]);
  });
});

/** Здесь слова раннего доступа законны в обоих режимах */
const ALLOWED = [
  'lib/waitlist.ts', // сами тексты оффера: показывать их или нет, решает место вызова
  'lib/claims/prelaunch-words.ts', // словарь этого сторожа
  'components/forms/BetaAccessForm.tsx', // форма беты: её рендерит только блок до запуска
  'components/forms/WaitlistForm.tsx', // форма раннего доступа: то же
  'app/api/template-download/route.ts', // уведомление владельцу, не текст сайта
  'lib/leads/sheet.ts', // заголовок столбца в таблице заявок
  'lib/metrika.ts', // названия целей Метрики
  'lib/legal/privacy-policy.ts', // цель обработки данных — верна и после запуска
  'lib/legal/terms.ts',
];

/** Компоненты, которые после запуска не рендерятся: их пропсы — тексты только до запуска */
const PRELAUNCH_COMPONENTS = ['WaitlistSection', 'WaitlistForm', 'BetaAccessForm'];

/** Константы с текстом оффера: обращение к ним — тот же текст до запуска */
const OFFER_NAMES = ['WAITLIST_OFFER', 'WAITLIST_OFFER_SHORT'];

function sources(dir: string, root = dir): Array<{ file: string; name: string }> {
  return readdirSync(dir).flatMap((entry) => {
    const file = path.join(dir, entry);
    if (statSync(file).isDirectory()) return sources(file, root);
    if (!/\.tsx?$/.test(entry) || /\.test\.tsx?$/.test(entry)) return [];
    return [{ file, name: path.relative(root, file).split(path.sep).join('/') }];
  });
}

const mentionsFlag = (node: ts.Node) => node.getText().includes('WAITLIST_MODE');

/** Стоит ли узел под условием с флагом: в ветке `?:`, справа от `&&`, в `if`, в функции с ранним выходом */
function isGuarded(node: ts.Node): boolean {
  for (let cur = node; cur.parent; cur = cur.parent) {
    const parent = cur.parent;
    if (ts.isConditionalExpression(parent) && parent.condition !== cur && mentionsFlag(parent.condition)) return true;
    if (ts.isBinaryExpression(parent) && parent.right === cur && mentionsFlag(parent.left)) return true;
    if (ts.isIfStatement(parent) && parent.expression !== cur && mentionsFlag(parent.expression)) return true;
    if (ts.isJsxAttribute(cur)) {
      const tag = cur.parent.parent;
      if (PRELAUNCH_COMPONENTS.includes(tag.tagName.getText())) return true;
    }
    // `if (!WAITLIST_MODE) return …` первым делом в функции: всё остальное в ней — до запуска
    const body = ts.isFunctionDeclaration(parent) || ts.isArrowFunction(parent) || ts.isFunctionExpression(parent) ? parent.body : undefined;
    if (body && ts.isBlock(body) && body.statements.some((s) => ts.isIfStatement(s) && mentionsFlag(s.expression))) return true;
  }
  return false;
}

/** Тексты и обращения к офферу в файле, не закрытые флагом */
function unguarded(file: string): string[] {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    const isText =
      ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateExpression(node) || ts.isJsxText(node);
    const isOffer =
      ts.isIdentifier(node) && OFFER_NAMES.includes(node.text) && !ts.isImportSpecifier(node.parent) && !ts.isVariableDeclaration(node.parent);
    if ((isText && PRELAUNCH_WORDS.test(node.getText())) || isOffer) {
      if (!isGuarded(node)) found.push(node.getText().replace(/\s+/g, ' ').slice(0, 70));
      if (isText) return;
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}
