'use client';

import { useEffect } from 'react';
import { reachGoal, type MetrikaGoal } from '@/lib/metrika';

interface ScrollGoalProps {
  goal: MetrikaGoal;
  /** Доля высоты страницы, после которой цель считается достигнутой (0…1) */
  fraction?: number;
}

/**
 * Цель «страница прокручена до …». Срабатывает один раз за загрузку страницы.
 *
 * Считается по нижней кромке окна: человек «дошёл до середины», когда середина
 * страницы появилась на экране, а не когда уехала под верхнюю кромку.
 */
export function ScrollGoal({ goal, fraction = 0.5 }: ScrollGoalProps) {
  useEffect(() => {
    let done = false;

    function check() {
      if (done) return;
      const total = document.documentElement.scrollHeight;
      const seen = window.scrollY + window.innerHeight;
      if (seen >= total * fraction) {
        done = true;
        reachGoal(goal);
        window.removeEventListener('scroll', check);
      }
    }

    window.addEventListener('scroll', check, { passive: true });
    // Короткая страница или якорная ссылка: порог может быть пройден сразу
    check();

    return () => window.removeEventListener('scroll', check);
  }, [goal, fraction]);

  return null;
}
