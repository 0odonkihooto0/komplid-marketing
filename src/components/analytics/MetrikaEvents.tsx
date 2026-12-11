'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { isMetrikaGoal, reachGoal, trackPageview, type GoalParams } from '@/lib/metrika';

/**
 * Собирает параметры цели из атрибутов элемента: data-goal-source="hero"
 * превращается в { source: 'hero' }.
 */
function goalParams(el: HTMLElement): GoalParams {
  const params: GoalParams = {};
  for (const [key, value] of Object.entries(el.dataset)) {
    if (!key.startsWith('goal') || key === 'goal' || value === undefined) continue;
    const name = key.slice(4);
    params[name.charAt(0).toLowerCase() + name.slice(1)] = value;
  }
  return params;
}

/**
 * События Метрики, общие для всего сайта. Ничего не рисует.
 *
 * 1. Просмотры при переходах внутри сайта — см. trackPageview в src/lib/metrika.ts.
 *    Первый просмотр отправляет сам счётчик при инициализации, поэтому первый
 *    рендер пропускается: иначе каждая загрузка считалась бы дважды.
 *
 * 2. Цели по щелчку. Элемент объявляет цель атрибутом data-goal="…" — так кнопки
 *    в серверных компонентах (тарифы, первый экран) остаются серверными, а новый
 *    клиентский компонент ради одного onClick не нужен. Обработчик один на документ.
 */
export function MetrikaEvents() {
  const pathname = usePathname();
  const previousUrl = useRef<string | null>(null);

  useEffect(() => {
    const url = window.location.href;
    const previous = previousUrl.current;
    previousUrl.current = url;

    // Первый рендер: просмотр уже отправлен кодом счётчика
    if (previous === null || previous === url) return;

    // Заголовок страницы Next обновляет чуть позже смены адреса; Метрика читает
    // document.title в момент отправки, поэтому даём ему обновиться
    const timer = window.setTimeout(() => trackPageview(url, previous), 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest('[data-goal]') : null;
      if (!(target instanceof HTMLElement)) return;
      const goal = target.dataset.goal;
      if (isMetrikaGoal(goal)) reachGoal(goal, goalParams(target));
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
