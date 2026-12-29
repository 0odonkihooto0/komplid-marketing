'use client';

import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

/** Совпал ли медиазапрос. На сервере и до гидратации — false. */
export function useMediaQuery(query: string): boolean {
  // Подписка постоянна для запроса: новая функция на каждом рендере заставляла React
  // снимать и заново вешать слушатель при каждой смене этапа на столе
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

/**
 * Во сколько раз элемент уже или шире «чертёжной» ширины base.
 * Нужен, чтобы вписать окно фиксированного размера в рамку переменной ширины
 * (монитор на столе). До первого замера — null, вёрстка берёт запасное значение из CSS.
 */
export function useElementScale(ref: RefObject<HTMLElement | null>, base: number): number | null {
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScale(el.clientWidth / base));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, base]);
  return scale;
}
