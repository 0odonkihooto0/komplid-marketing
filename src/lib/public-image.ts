import { readFileSync } from 'node:fs';
import path from 'node:path';

export interface PublicImage {
  /** Адрес для next/image — от корня сайта */
  src: string;
  width: number;
  height: number;
}

/** Сигнатура PNG — восемь байт в начале файла. */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * Размеры PNG по абсолютному пути — читается только заголовок IHDR: он всегда
 * идёт первым чанком, ширина и высота лежат по смещениям 16 и 20 (big-endian).
 * Файла нет или это не PNG — null: вызывающий код рисует заглушку, а не битую картинку.
 */
export function readPngSize(file: string): { width: number; height: number } | null {
  let head: Buffer;
  try {
    head = readFileSync(file).subarray(0, 24);
  } catch {
    return null;
  }

  if (head.length < 24 || !head.subarray(0, 8).equals(PNG_SIGNATURE)) return null;

  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width === 0 || height === 0) return null;
  return { width, height };
}

/**
 * Каталог снимков приложения. Путь собран до самой папки намеренно: сборщик
 * разбирает path.join(process.cwd(), …) как ссылку на файлы проекта, и прежний
 * вариант `public/<что угодно>` тащил в анализ сборки все 13 тысяч файлов public,
 * включая корпус нормативов (предупреждение Turbopack «overly broad pattern»).
 */
const HOME_SHOTS_DIR = path.join(process.cwd(), 'public', 'images', 'home');

/**
 * Снимок приложения из public/images/home: имя без расширения, например
 * «web-aosr-light». Размеры читаются на сборке — next/image нужны width и height,
 * а захардкоженные исказили бы снимок после пересъёмки в другом размере.
 */
export function readHomeShot(name: string): PublicImage | null {
  const size = readPngSize(path.join(HOME_SHOTS_DIR, `${name}.png`));
  return size ? { src: `/images/home/${name}.png`, ...size } : null;
}
