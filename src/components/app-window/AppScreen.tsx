'use client';

import type { AppModule } from '@/lib/home/types';
import { Decisions, Kpi, Rows } from './AppBlocks';
import { Chat, Gantt, Photos, Sites } from './AppMedia';

interface Props {
  module: AppModule;
  /** Строка над заголовком: объект или компания */
  crumb: string;
  today: string;
}

/**
 * Экран модуля в макете приложения: заголовок, вкладки и блоки, которые есть в данных.
 * Порядок блоков постоянный — показатели, таблица, дела, фото, переписка, график, объекты.
 */
export function AppScreen({ module: m, crumb, today }: Props) {
  return (
    <>
      <div className="appw__crumb">
        <span>{crumb}</span>
        <span>{today}</span>
      </div>
      <h3>{m.title ?? m.name}</h3>
      {m.sub && <p className="appw__note">{m.sub}</p>}
      {m.tabs ? (
        <div className="appw__tabs">
          {m.tabs.map((tab, i) => (
            <span key={tab} data-on={i === (m.activeTab ?? 0)}>
              {tab}
            </span>
          ))}
        </div>
      ) : (
        <div className="appw__gap" />
      )}
      {m.kpi && <Kpi items={m.kpi} />}
      {m.columns && m.rows && <Rows columns={m.columns} rows={m.rows} fresh={m.fresh} />}
      {m.decisions && <Decisions title={m.listTitle} items={m.decisions} />}
      {m.photos && <Photos items={m.photos} />}
      {m.messages && <Chat items={m.messages} />}
      {m.gantt && <Gantt rows={m.gantt} />}
      {m.sites && <Sites items={m.sites} />}
    </>
  );
}
