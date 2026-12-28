'use client';

import { useEffect, useState, type RefObject } from 'react';

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Провода от формы записи к окнам: один ствол от формы и ветки — в левый край окна
 * или через просвет под первым рядом. Возвращает атрибут d для каждого модуля из списка.
 * На узких экранах форма скрыта — тогда проводов нет (пустой массив).
 */
export function useRecordWires(stage: RefObject<HTMLElement | null>, modules: readonly string[]): string[] {
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;

    const box = (el: HTMLElement): Box => {
      let x = 0;
      let y = 0;
      for (let node: HTMLElement | null = el; node && node !== root; node = node.offsetParent as HTMLElement | null) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };

    const draw = () => {
      const form = root.querySelector<HTMLElement>('.rec-form');
      const firstTile = root.querySelector<HTMLElement>('.rec-tile');
      if (!form || !firstTile || !form.offsetWidth) return setPaths([]);

      const f = box(form);
      const first = box(firstTile);
      const x0 = f.x + f.w + 4;
      const y0 = f.y + f.h / 2;
      const bus = (x0 + first.x) / 2;
      const gap = first.y + first.h + 7.5;

      setPaths(
        modules.map((id) => {
          const tile = root.querySelector<HTMLElement>(`.rec-tile[data-id="${id}"]`);
          if (!tile) return '';
          const t = box(tile);
          const left = t.x - first.x < 4;
          const y1 = left ? t.y + t.h / 2 : gap;
          const v = Math.sign(y1 - y0) || 1;
          const r = Math.min(9, Math.abs(y1 - y0) / 2);
          const trunk = `M${x0} ${y0}H${bus - r}q${r} 0 ${r} ${v * r}V${y1 - v * r}q0 ${v * r} ${r} ${v * r}`;
          if (left) return `${trunk}H${t.x - 3}`;
          const cx = t.x + t.w / 2;
          const s = t.y > gap ? 1 : -1;
          return `${trunk}H${cx - 6}q6 0 6 ${s * 6}V${s > 0 ? t.y - 2 : t.y + t.h + 2}`;
        }),
      );
    };

    const observer = new ResizeObserver(draw);
    observer.observe(root);
    draw();
    return () => observer.disconnect();
  }, [stage, modules]);

  return paths;
}
