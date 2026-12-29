'use client';

import Image from 'next/image';
import type { AppModule, GanttRow, SiteCard } from '@/lib/home/types';
import { CellView } from './AppBlocks';

export function Photos({ items }: { items: NonNullable<AppModule['photos']> }) {
  return (
    <div className="appw-photos">
      {items.map(([title, when], i) => (
        <div key={title}>
          <Image src={`/images/home/desk/photo-${i + 1}.svg`} alt="" width={200} height={130} />
          <b>{title}</b>
          {when}, координаты есть
        </div>
      ))}
    </div>
  );
}

export function Chat({ items }: { items: NonNullable<AppModule['messages']> }) {
  return (
    <div className="appw-chat">
      {items.map(([who, text, mine]) => (
        <p key={text} data-me={Boolean(mine)}>
          {who && <small>{who}</small>}
          {text}
        </p>
      ))}
    </div>
  );
}

const MONTHS = ['июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];

export function Gantt({ rows }: { rows: GanttRow[] }) {
  return (
    <div className="appw-gantt">
      <div>
        <span />
        <span className="appw-gantt__months">
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </span>
      </div>
      {rows.map((g) => (
        <div key={g.name} data-late={Boolean(g.late)}>
          <span>
            {g.name}
            <small>{g.volume}</small>
          </span>
          <span className="appw-gantt__line">
            <i style={{ left: `${g.start}%`, width: `${g.length}%` }}>
              <b style={{ width: `${g.done}%` }} />
            </i>
            <u />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Портфель: по объекту — отставание и три полоски (график, комплектность ИД, оплачено) */
export function Sites({ items }: { items: SiteCard[] }) {
  return (
    <div className="appw-sites">
      {items.map((s) => (
        <article key={s.name}>
          <header>
            <b>{s.name}</b>
            <CellView cell={s.state} />
          </header>
          <p>{s.sub}</p>
          {s.bars.map(([label, value]) => (
            <div className="appw-sites__bar" key={label}>
              <span>{label}</span>
              <i>
                <b style={{ width: `${value}%` }} />
              </i>
              <span>{value}%</span>
            </div>
          ))}
          <footer>
            {s.tags.map((t) => (
              <span className="appw-chip" key={t}>
                {t}
              </span>
            ))}
          </footer>
        </article>
      ))}
    </div>
  );
}
