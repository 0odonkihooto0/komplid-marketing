'use client';

import { useState } from 'react';
import type { AppModule, Cell, Decision } from '@/lib/home/types';

/** Плашка состояния или обычный текст ячейки */
export function CellView({ cell }: { cell: Cell }) {
  if (typeof cell === 'string') return <>{cell}</>;
  return (
    <span className="appw-chip" data-tone={cell[0]}>
      {cell[1]}
    </span>
  );
}

export function Kpi({ items }: { items: NonNullable<AppModule['kpi']> }) {
  return (
    <div className="appw__kpi">
      {items.map(([label, value, note]) => (
        <div key={label}>
          {label}
          <b>{value}</b>
          {note}
        </div>
      ))}
    </div>
  );
}

export function Rows({ columns, rows, fresh }: { columns: string[]; rows: Cell[][]; fresh?: boolean }) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} data-new={Boolean(fresh && i === 0)}>
            {row.map((cell, k) => (
              <td key={k}>
                <CellView cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Список дел. Кнопка с `done` в макете «срабатывает» — меняет подпись; остальные
 * ничего не делают: в приложении они открывают документ, а не решают на месте.
 */
export function Decisions({ title, items }: { title?: string; items: Decision[] }) {
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  return (
    <>
      <p className="appw__sub">{title ?? 'Требует решения'}</p>
      <ol className="appw-todo">
        {items.map((d, i) => (
          <li key={d.title} data-late={Boolean(d.late)} data-done={done.has(i)}>
            <time>{d.date}</time>
            <p>
              {d.title}
              <span>{d.note}</span>
            </p>
            <button type="button" onClick={() => d.done && setDone(new Set(done).add(i))}>
              {done.has(i) ? d.done : d.action}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
