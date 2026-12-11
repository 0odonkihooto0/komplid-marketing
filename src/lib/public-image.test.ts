import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { readHomeShot, readPngSize } from './public-image';

const publicFile = (...parts: string[]) => path.join(process.cwd(), 'public', ...parts);

describe('readPngSize', () => {
  it('читает размеры настоящего PNG', () => {
    expect(readPngSize(publicFile('icons', 'icon-192.png'))).toEqual({ width: 192, height: 192 });
  });

  it('отсутствующий файл — null, а не исключение', () => {
    expect(readPngSize(publicFile('images', 'home', 'nothing-here.png'))).toBeNull();
  });

  it('не-PNG отвергается: размеры из него не прочитать', () => {
    expect(readPngSize(publicFile('brand', 'komplid-mark.svg'))).toBeNull();
  });
});

describe('readHomeShot', () => {
  /** Кадры первого экрана: по два на шаг, в светлой и тёмной теме. */
  const SHOTS = ['phone-entry', 'phone-aosr', 'phone-ks2', 'web-aosr', 'web-ks2'];

  it('все кадры первого экрана лежат на месте в обеих темах', () => {
    for (const shot of SHOTS) {
      for (const theme of ['light', 'dark']) {
        const image = readHomeShot(`${shot}-${theme}`);
        expect(image, `${shot}-${theme}.png`).not.toBeNull();
        expect(image?.src).toBe(`/images/home/${shot}-${theme}.png`);
      }
    }
  });

  it('светлая и тёмная версии кадра одного размера — иначе при смене темы прыгнет вёрстка', () => {
    for (const shot of SHOTS) {
      const light = readHomeShot(`${shot}-light`);
      const dark = readHomeShot(`${shot}-dark`);
      expect([dark?.width, dark?.height], shot).toEqual([light?.width, light?.height]);
    }
  });

  it('нет файла — null', () => {
    expect(readHomeShot('nothing-here')).toBeNull();
  });
});
