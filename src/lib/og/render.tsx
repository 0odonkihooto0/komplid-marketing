import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Картинка для ссылок (Open Graph) — одна вёрстка на весь сайт.
 *
 * Зачем: ссылки на шаблоны и калькуляторы пересылают в рабочие чаты, и у большей
 * части страниц картинки не было вовсе. Причина — правило Metadata API: страница
 * со своим `openGraph` без `images` не наследует картинку корневого layout,
 * а заменяет блок целиком. Файл `opengraph-image.tsx` в сегменте закрывает это
 * для сегмента и всех вложенных страниц, а заголовок на картинке у каждого свой.
 *
 * Картинки собираются на сборке (статические сегменты и generateStaticParams),
 * но шрифты читаются с диска по пути от корня проекта — поэтому `src/assets/fonts`
 * копируется и в рабочий образ (см. Dockerfile): запрос к картинке страницы,
 * которой не было на сборке, не должен падать.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

/** Цвета брендбука в hex: движок отрисовки не понимает oklch из globals.css. */
const COLOR = {
  bg: '#14161b',
  panel: '#1b1e25',
  line: '#2b2f39',
  text: '#f3f4f6',
  muted: '#9299a6',
  amber: '#F5A524',
  amberInk: '#1a0f00',
} as const;

const FONT_DIR = path.join(process.cwd(), 'src', 'assets', 'fonts');

/**
 * Начертания. У каждого два файла — кириллица и латиница (это разные поднаборы),
 * и имена у них разные намеренно: движок отрисовки подбирает шрифт для символа
 * по списку font-family, а два файла под одним именем он не перебирает — берёт
 * первый, и кириллица уходила в чужой запасной шрифт, за которым движок ещё
 * и ходил в сеть прямо во время сборки.
 */
const FONT_FILES = [
  { name: 'Geologica Cyr', weight: 500, file: 'geologica-cyrillic-500-normal.woff' },
  { name: 'Geologica Lat', weight: 500, file: 'geologica-latin-500-normal.woff' },
  { name: 'Onest Cyr', weight: 400, file: 'onest-cyrillic-400-normal.woff' },
  { name: 'Onest Lat', weight: 400, file: 'onest-latin-400-normal.woff' },
  { name: 'Mono Cyr', weight: 500, file: 'jetbrains-mono-cyrillic-500-normal.woff' },
  { name: 'Mono Lat', weight: 500, file: 'jetbrains-mono-latin-500-normal.woff' },
] as const;

/** Стеки: кириллица первой — текста на ней больше, цифры и знаки добирает латиница. */
const FONT = {
  display: '"Geologica Cyr", "Geologica Lat"',
  text: '"Onest Cyr", "Onest Lat"',
  mono: '"Mono Cyr", "Mono Lat"',
} as const;

type OgFont = { name: string; data: Buffer; weight: 400 | 500; style: 'normal' };

let fontsPromise: Promise<OgFont[]> | null = null;

/** Шрифты читаются один раз на процесс: на сборке картинок сотни. */
function loadFonts(): Promise<OgFont[]> {
  fontsPromise ??= Promise.all(
    FONT_FILES.map(async (font) => ({
      name: font.name,
      data: await readFile(path.join(FONT_DIR, font.file)),
      weight: font.weight,
      style: 'normal' as const,
    }))
  );
  return fontsPromise;
}

export interface OgImageOptions {
  /** Раздел сайта — мелкая строка над заголовком: «Шаблон документа», «Калькулятор» */
  section: string;
  /** Заголовок страницы. Длинный будет набран мельче, слишком длинный — обрезан. */
  title: string;
  /** Короткая строка внизу слева: формат файла, норматив, цена */
  note?: string;
}

/** Предел длины заголовка: дальше он не помещается в четыре строки даже мелким кеглем. */
const TITLE_MAX = 120;

/** Обрезает заголовок по слову и ставит многоточие. */
export function ogTitle(title: string): string {
  const clean = title.replace(/\s+/g, ' ').trim();
  if (clean.length <= TITLE_MAX) return clean;
  const cut = clean.slice(0, TITLE_MAX);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : TITLE_MAX).replace(/[\s,.:;—–-]+$/, '')}…`;
}

/** Кегль заголовка по длине: короткий набирается крупно, длинный — мельче. */
export function ogTitleSize(title: string): number {
  const length = title.length;
  if (length <= 34) return 76;
  if (length <= 56) return 64;
  if (length <= 84) return 54;
  return 46;
}

/** Знак-галочка — тот же контур, что в public/brand/komplid-mark.svg. */
const MARK_PATH =
  'M4.2 49.8A11 11 0 0 1 19.8 34.2L51 65.4Q76 40 107.2 9.2A4 4 0 0 1 112.8 14.8Q80 53 54.5 84.5Q41 86.6 38.2 83.8Z';

/** Полоса-штриховка «стройплощадка» внизу — как отбивка под первым экраном сайта. */
function HatchRule() {
  const stripes = Array.from({ length: 42 }, (_, index) => index);
  return (
    <div style={{ display: 'flex', height: 18, width: '100%', overflow: 'hidden', background: COLOR.bg }}>
      {stripes.map((index) => (
        <div
          key={index}
          style={{
            width: 18,
            height: 40,
            marginRight: 12,
            marginTop: -10,
            background: COLOR.amber,
            transform: 'skewX(-28deg)',
          }}
        />
      ))}
    </div>
  );
}

export async function renderOgImage({ section, title, note }: OgImageOptions): Promise<ImageResponse> {
  const fonts = await loadFonts();
  const heading = ogTitle(title);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: COLOR.bg,
          color: COLOR.text,
          fontFamily: FONT.text,
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 64px 44px',
            backgroundImage: `linear-gradient(135deg, ${COLOR.panel} 0%, ${COLOR.bg} 55%)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg viewBox="0 0 120 100" width="50" height="42">
              <path d={MARK_PATH} fill={COLOR.amber} />
            </svg>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Комплид
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: COLOR.amber,
              }}
            >
              <div style={{ width: 36, height: 2, background: COLOR.amber }} />
              {section}
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: FONT.display,
                fontSize: ogTitleSize(heading),
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
              }}
            >
              {heading}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 22,
              borderTop: `1px solid ${COLOR.line}`,
              fontSize: 24,
              color: COLOR.muted,
            }}
          >
            <div style={{ display: 'flex' }}>{note ?? 'Строительство под контролем'}</div>
            <div style={{ display: 'flex', fontFamily: FONT.mono, fontSize: 22, color: COLOR.text }}>
              komplid.ru
            </div>
          </div>
        </div>
        <HatchRule />
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
