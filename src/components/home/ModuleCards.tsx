import {
  FileCheck2, Scale, NotebookPen, ShieldCheck, Gauge, FileSignature, CalendarRange,
  Camera, Box, PackageCheck, Truck, FolderOpen, BarChart3, Building2,
  Sun, Layers, Inbox, Library, Users, Settings2,
  MessagesSquare, MessageCircle, HardHat, Bot,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Module } from '@/lib/home-data';

/** Иконка на модуль. Ключ — номер из эталона, чтобы порядок не разъезжался. */
const ICONS: Record<string, LucideIcon> = {
  '01': Gauge, '02': FileCheck2, '03': Scale, '04': FileSignature,
  '05': NotebookPen, '06': Camera, '07': Building2, '08': MessagesSquare,
  '09': MessageCircle, '10': Box, '11': CalendarRange, '12': Truck,
  '13': PackageCheck, '14': ShieldCheck, '15': HardHat, '16': BarChart3,
  '17': Bot, '18': Sun, '19': Inbox, '20': Layers, '21': FolderOpen,
  '22': Library, '23': Users, '24': Settings2,
};

/** Заголовок карточки: у аббревиатуры («ИД», «ГПР») — её расшифровка. */
function moduleTitle(mod: Module): string {
  return mod.full ?? mod.name;
}

/** Строка номера: рядом с ним — название из меню, если заголовком стоит расшифровка. */
function moduleNo(mod: Module): string {
  return mod.full ? `${mod.no} · ${mod.name}` : mod.no;
}

function ModuleIcon({ no, size }: { no: string; size: number }) {
  const Icon = ICONS[no] ?? FolderOpen;
  return <Icon size={size} strokeWidth={1.7} />;
}

/**
 * Крупная карточка ключевого модуля: описание и ярлыки возможностей.
 *
 * `wakeDelay` — очередь подсветки из эталона: карточки по очереди коротко
 * загораются, будто в модуле произошло событие. Разъехавшиеся задержки
 * превращают это в мигание всей сетки, поэтому шаг задаёт вызывающий.
 */
export function FeaturedModuleCard({ mod, wakeDelay }: { mod: Module; wakeDelay?: string }) {
  return (
    <div className="mod-featured" style={{ position: 'relative', overflow: 'hidden' }}>
      <span
        className="anim-wake"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          border: '1px solid transparent',
          pointerEvents: 'none',
          animationDelay: wakeDelay,
        }}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
        <span
          style={{
            flex: 'none',
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'var(--accSoft)',
            color: 'var(--acc)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <ModuleIcon no={mod.no} size={19} />
        </span>
        <div>
          <div className="counter-label" style={{ marginTop: 0, letterSpacing: '0.12em' }}>
            {moduleNo(mod)}
          </div>
          <h3 style={{ margin: '3px 0 0', fontSize: 17, fontWeight: 500, letterSpacing: 0 }}>
            {moduleTitle(mod)}
          </h3>
        </div>
      </div>
      <p
        style={{
          position: 'relative',
          margin: '14px 0 0',
          fontSize: 12.5,
          lineHeight: 1.55,
          color: 'var(--t3)',
        }}
      >
        {mod.description}
      </p>
      <div
        style={{ position: 'relative', marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}
      >
        {mod.tags?.map((tag) => (
          <span
            key={tag}
            style={{
              padding: '4px 9px',
              borderRadius: 6,
              background: 'var(--panel3)',
              border: '1px solid var(--line2)',
              fontSize: 11,
              color: 'var(--t3)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Компактная карточка: номер, название и подпись одной строкой. */
export function CompactModuleCard({ mod }: { mod: Module }) {
  return (
    <div className="mod-compact">
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span
          style={{
            flex: 'none',
            width: 26,
            height: 26,
            borderRadius: 8,
            border: '1px solid var(--line2)',
            color: 'var(--acc)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <ModuleIcon no={mod.no} size={15} />
        </span>
        <span className="counter-label" style={{ marginTop: 0, letterSpacing: '0.12em' }}>
          {moduleNo(mod)}
        </span>
      </div>
      <div style={{ marginTop: 12, fontSize: 13.5, fontWeight: 500, color: 'var(--t2)' }}>
        {moduleTitle(mod)}
      </div>
      <div style={{ marginTop: 5, fontSize: 11, lineHeight: 1.4, color: 'var(--t4)' }}>
        {mod.summary}
      </div>
    </div>
  );
}
