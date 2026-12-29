'use client';

import { useState } from 'react';
import { AppWindow } from '@/components/app-window/AppWindow';
import { SECTIONS } from '@/lib/home/data';

/**
 * «Все стройки — в одном окне»: то же окно приложения, но с семью общими разделами
 * над объектами. Заменило сетку из 24 карточек модулей: 17 модулей объекта человек
 * уже открыл в мониторе на первом экране. Экраны сверены по коду приложения 28.12.2026
 * (docs/memory/app-global-screens.md).
 */
export function OrgSection() {
  const O = SECTIONS.org;
  const [activeId, setActiveId] = useState(O.start);

  return (
    <section className="hs org" id="org">
      <div className="hs__in">
        <div className="hs__head">
          <h2 className="hs__title">{O.title}</h2>
          <p className="hs__lead">{O.lead}</p>
        </div>
        <div className="org__window" data-nosnippet>
          <AppWindow modules={O.modules} activeId={activeId} onSelect={setActiveId} crumb={O.crumb} today={O.today} label="Общие разделы" bar />
        </div>
        <p className="org__note">{O.note}</p>
      </div>
    </section>
  );
}
