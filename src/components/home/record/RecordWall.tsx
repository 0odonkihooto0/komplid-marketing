'use client';

import { DESK } from '@/lib/home/data';
import { tileAt, updateFor } from '@/lib/home/record-model';
import type { RecordTile } from '@/lib/home/types';

function TileBody({ tile }: { tile: Omit<RecordTile, 'after'> }) {
  const value = tile.value ? <b>{tile.value}</b> : null;
  if (!tile.wide) {
    return (
      <>
        {value}
        <span>{tile.label}</span>
      </>
    );
  }
  return (
    <>
      <span>
        {value}
        {tile.label}
      </span>
      {tile.bar ? (
        <span className="rec-bar">
          {tile.bar.map((width, i) => (
            <i key={i} style={{ width: `${width}%` }} />
          ))}
        </span>
      ) : (
        <span>{tile.text}</span>
      )}
    </>
  );
}

interface Props {
  /** Шаг, до которого дошли цифры в плитках (отстаёт от проводов на время их полёта) */
  step: number;
  /** Запись уже отправлена: незадетые окна отступают в фон */
  sent: boolean;
  onOpen: (id: string, tile: HTMLButtonElement) => void;
}

/** Стена окон: по плитке на модуль объекта. Задетые записью — белые и в рамке. */
export function RecordWall({ step, sent, onOpen }: Props) {
  return (
    <div className="rec-wall" data-sent={sent}>
      {DESK.modules.map((m) => {
        const tile = tileAt(DESK.record, m.id, step);
        if (!tile) return null;
        return (
          <button
            key={m.id}
            type="button"
            className={tile.wide ? 'rec-tile rec-tile--wide' : 'rec-tile'}
            data-id={m.id}
            data-new={Boolean(updateFor(DESK.record, m.id, step))}
            onClick={(e) => onOpen(m.id, e.currentTarget)}
          >
            <span className="rec-tile__name">{m.name}</span>
            <span className="rec-tile__body">
              <TileBody tile={tile} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
