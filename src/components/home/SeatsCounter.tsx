'use client';

import { useEffect, useState } from 'react';
import { BETA_SEATS_TOTAL, seatsPhrase, shouldShowSeats } from '@/lib/waitlist';

/**
 * Остаток мест в закрытой бете. Число подтягивается с /api/waitlist-seats
 * уже в браузере: страница статическая, и посчитанное при сборке значение
 * застряло бы до следующего деплоя.
 *
 * Показывается не всегда: пока занято меньше SEATS_COUNTER_MIN_TAKEN мест,
 * компонент не рисует ничего (см. комментарий у константы в src/lib/waitlist.ts).
 * Заглушка вроде «осталось мало мест» была бы ровно тем недостоверным дефицитом,
 * которого мы избегаем, — поэтому либо настоящее число, либо тишина.
 *
 * На главной счётчиков два (первый экран и форма внизу) — запрос у них общий.
 */
let pending: Promise<number | null> | null = null;

function fetchSeatsLeft(): Promise<number | null> {
  pending ??= fetch('/api/waitlist-seats')
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { left?: number } | null) => (typeof data?.left === 'number' ? data.left : null))
    // Счётчик необязателен: без него строка оффера просто короче.
    .catch(() => null)
    // Общий только одновременный запрос: на следующей странице число запросится заново
    .finally(() => {
      pending = null;
    });
  return pending;
}

export function SeatsCounter() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetchSeatsLeft().then((value) => {
      if (!cancelled && value !== null) setLeft(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (left === null || !shouldShowSeats(left)) return null;

  return (
    <>
      {/* Точка пульсирует, только когда число мест реальное: мигающий индикатор
          рядом с пустотой обещал бы дефицит, которого мы не считали. */}
      {/* inline-block: в строке текста (первый экран главной) у простого span нет размеров, и точка пропадала */}
      <span
        className="anim-pulse"
        style={{
          display: 'inline-block',
          verticalAlign: 'middle',
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: 'var(--acc)',
          flex: 'none',
        }}
      />
      <span style={{ color: 'var(--t4)' }}>
        {/* Пробел виден только в строке текста: во флекс-контейнере его съедает начало строки */}{' '}
        осталось {seatsPhrase(left)} из {BETA_SEATS_TOTAL}
      </span>
    </>
  );
}
