'use client';

import type { CSSProperties } from 'react';
import type { AppModule } from '@/lib/home/types';
import { AppScreen } from './AppScreen';
import { FALLBACK_ICON, MODULE_ICONS } from './module-icons';

export interface AppWindowProps {
  modules: readonly AppModule[];
  activeId: string;
  onSelect: (id: string) => void;
  crumb: string;
  today: string;
  /** Подпись группы кнопок меню для скринридера */
  label: string;
  /** Меню строкой сверху: окно компании с семью общими разделами */
  bar?: boolean;
  /** Показать вместо экрана выбранного модуля другой его вид — например, сданный объект */
  screen?: AppModule;
  /** Объект сдан: счётчики дел в меню гаснут */
  closed?: boolean;
  /** Окно показано картинкой и не принимает нажатия (монитор на телефоне) */
  inert?: boolean;
  style?: CSSProperties;
}

/**
 * Макет окна приложения: меню модулей и экран выбранного. Данные вымышлены —
 * рядом с окном на странице обязана стоять подпись «пример» (CLAUDE.md §21).
 * Вёрстка — src/styles/home-desk.css, общая с эталоном дизайна.
 */
export function AppWindow({ modules, activeId, onSelect, crumb, today, label, bar, screen, closed, inert, style }: AppWindowProps) {
  const active = screen ?? modules.find((m) => m.id === activeId) ?? modules[0];
  if (!active) return null;

  return (
    <div className={bar ? 'appw appw--bar' : 'appw'} data-closed={Boolean(closed)} inert={inert} style={style}>
      <div className="appw__menu" role="group" aria-label={label}>
        {modules.map((m) => {
          const Icon = MODULE_ICONS[m.id] ?? FALLBACK_ICON;
          return (
            <button key={m.id} type="button" aria-pressed={m.id === activeId} onClick={() => onSelect(m.id)}>
              <Icon aria-hidden="true" />
              <span>{m.name}</span>
              {m.badge && <em>{m.badge}</em>}
            </button>
          );
        })}
      </div>
      <div className="appw__view" aria-live="polite">
        {/* key сбрасывает отмеченные дела при переходе на другой экран */}
        <AppScreen key={`${active.id}-${today}`} module={active} crumb={crumb} today={today} />
      </div>
    </div>
  );
}
