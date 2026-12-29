'use client';

import { Fragment, type CSSProperties } from 'react';
import { DESK } from '@/lib/home/data';
import type { Sheet } from '@/lib/home/types';

/** Поворот и сдвиг листа, пока он лежит в стопке: градусы, проценты по x и y */
const REST: ReadonlyArray<readonly [number, number, number]> = [
  [-7, -5, 1], [5, 6, -2], [-4, -8, -3], [8, 4, 2], [3, 9, -5],
];

function SheetBody({ sheet }: { sheet: Sheet }) {
  if (sheet.kit) {
    return (
      <span>
        <b>{sheet.title}</b>
        {sheet.sub}
      </span>
    );
  }
  return (
    <>
      <b>{sheet.title}</b>
      <small>{sheet.sub}</small>
      {sheet.rows?.map(([name, value, hot]) => (
        <span key={name} className={hot ? 'desk-sheet__row desk-sheet__row--hot' : 'desk-sheet__row'}>
          <span>{name}</span>
          <span>{value}</span>
        </span>
      ))}
      {sheet.fields?.map(([name, value]) => (
        <span key={name} className="desk-sheet__row desk-sheet__row--field">
          <span>{name}</span>
          <span>{value}</span>
        </span>
      ))}
      {sheet.stamp && (
        <span className="desk-sheet__stamp">
          {sheet.stamp.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </span>
      )}
      {sheet.round && <span className="desk-sheet__stamp desk-sheet__stamp--round">{sheet.round}</span>}
    </>
  );
}

/** Стопка документов: по листу на этап. Лист выбранного этапа лежит сверху и ровно. */
export function DeskSheets({ stage, onStage }: { stage: number; onStage: (index: number) => void }) {
  return (
    <div className="desk__item desk__pile">
      {DESK.sheets.map((sheet, i) => {
        const [turn, dx, dy] = REST[i] ?? [0, 0, 0];
        const z = i === stage ? 9 : i < stage ? i + 1 : 5 - i;
        const style = { '--r': `${turn}deg`, '--dx': `${dx}%`, '--dy': `${dy}%`, '--z': z } as CSSProperties;
        return (
          <button
            key={sheet.title}
            type="button"
            className={sheet.kit ? 'desk-sheet desk-sheet--kit' : 'desk-sheet'}
            style={style}
            aria-current={i === stage}
            aria-label={`${sheet.title}: этап «${DESK.stages[i]?.name ?? ''}»`}
            onClick={() => onStage(i)}
          >
            <SheetBody sheet={sheet} />
          </button>
        );
      })}
    </div>
  );
}
