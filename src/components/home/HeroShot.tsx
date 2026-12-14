import Image from 'next/image';
import type { PublicImage } from '@/lib/public-image';

/** Один кадр в двух темах: светлый снимок приложения и тёмный. */
export interface ThemedShot {
  light: PublicImage | null;
  dark: PublicImage | null;
  alt: string;
}

interface HeroShotProps {
  shot: ThemedShot;
  /** Какой ширины кадр на разных экранах — по этому браузер выбирает файл */
  sizes: string;
  /** Первый кадр грузится сразу: он кандидат на LCP */
  priority?: boolean;
}

/**
 * Снимок интерфейса на первом экране — в той же теме, что и сайт.
 *
 * Обе версии лежат в разметке, лишнюю прячет CSS по html[data-theme]
 * (.only-light / .only-dark). `<picture>` с prefers-color-scheme не годится:
 * тема сайта переключается кнопкой и может не совпадать с системной.
 * Тёмная версия всегда ленивая — пока она скрыта, браузер её не скачивает.
 *
 * Если файла нет (снимки переснимаются со стенда, см. scripts/capture-hero-shots.cjs),
 * вместо битой картинки рисуется штриховка: вёрстка остаётся проверяемой.
 */
export function HeroShot({ shot, sizes, priority }: HeroShotProps) {
  const light = shot.light ?? shot.dark;
  const dark = shot.dark;

  if (!light) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          backgroundImage:
            'repeating-linear-gradient(135deg, var(--hatchA) 0 6px, var(--hatchB) 6px 12px)',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--t4)',
        }}
      >
        снимок интерфейса
      </div>
    );
  }

  return (
    <>
      <Image
        src={light.src}
        alt={shot.alt}
        width={light.width}
        height={light.height}
        sizes={sizes}
        priority={priority}
        className={dark ? 'hero-shot only-light' : 'hero-shot'}
      />
      {dark && (
        <Image
          src={dark.src}
          alt={shot.alt}
          width={dark.width}
          height={dark.height}
          sizes={sizes}
          loading="lazy"
          className="hero-shot only-dark"
        />
      )}
    </>
  );
}
