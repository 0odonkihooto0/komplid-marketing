'use client';

import { useEffect, useRef, useState } from 'react';
import { AppWindow, type AppWindowProps } from '@/components/app-window/AppWindow';
import { SeatsCounter } from '@/components/home/SeatsCounter';
import { DESK, HOME_COPY } from '@/lib/home/data';
import { primaryCtaHref, primaryCtaLabel, signupHref, WAITLIST_MODE, WAITLIST_OFFER_SHORT } from '@/lib/waitlist';
import { DeskMonitor, DeskScene } from './DeskScene';

/** Этап по умолчанию — «Построить»: в мониторе журнал, на столе дом в лесах */
const START_STAGE = 2;
const LAST_STAGE = DESK.stages.length - 1;
/** Модуль, в котором показан сданный объект */
const HANDOVER_MODULE = '02';
const byId = new Map(DESK.modules.map((m) => [m.id, m]));

type View = 'desk' | 'zoom' | 'seat';

/**
 * Первый экран «Вся стройка на одном столе» (вариант 6а, выбран владельцем 25.12.2026).
 * Этап выбирают полосой под столом, листом в стопке или щелчком по дому; монитор,
 * лист и дом меняются вместе. Полоса этапов заменила отдельную секцию «Жизненный цикл».
 */
export function DeskHero() {
  const [stage, setStage] = useState(START_STAGE);
  const [moduleId, setModuleId] = useState(DESK.stages[START_STAGE]?.screen ?? '05');
  // Последний этап показывает модуль уже сданным; любой выбор в меню возвращает обычный вид
  const [handover, setHandover] = useState(false);
  const [view, setView] = useState<View>('desk');
  const sitButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const wasSeated = useRef(false);
  const zoomTimer = useRef(0);

  const goStage = (index: number) => {
    setStage(index);
    setModuleId(DESK.stages[index]?.screen ?? moduleId);
    setHandover(index === LAST_STAGE);
  };
  const open = (id: string) => {
    setModuleId(id);
    setHandover(false);
  };
  /** «Сесть за компьютер»: монитор приближается, и вместо стола — окно в полный размер */
  const sit = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setView('seat');
    setView('zoom');
    // Повторное нажатие во время приближения не заводит второй таймер
    window.clearTimeout(zoomTimer.current);
    zoomTimer.current = window.setTimeout(() => setView('seat'), 420);
  };
  useEffect(() => () => window.clearTimeout(zoomTimer.current), []);

  // Фокус идёт за человеком: сел — на «Вернуться», вернулся — на «Сесть»
  useEffect(() => {
    if (view === 'seat') {
      wasSeated.current = true;
      backButton.current?.focus({ preventScroll: true });
      backButton.current?.scrollIntoView({ block: 'nearest' });
    } else if (view === 'desk' && wasSeated.current) {
      wasSeated.current = false;
      sitButton.current?.focus({ preventScroll: true });
    }
  }, [view]);

  const base = byId.get(HANDOVER_MODULE);
  const closed = handover && moduleId === HANDOVER_MODULE && Boolean(base);
  const win: AppWindowProps = {
    modules: DESK.modules,
    activeId: moduleId,
    onSelect: open,
    crumb: DESK.object,
    today: closed ? DESK.handover.today : DESK.today,
    label: 'Модули объекта',
    screen: closed && base ? { ...base, kpi: DESK.handover.kpi, rows: DESK.handover.rows } : undefined,
    closed,
  };

  return (
    <div>
      {/* id="modules": пункт «Модули» в подвале ведёт сюда — 17 модулей объекта открыты в мониторе */}
      <section className={view === 'zoom' ? 'desk desk--zoom' : 'desk'} id="modules" hidden={view === 'seat'}>
        <div className="desk__copy">
          <h1 className="desk__title">{HOME_COPY.title.replace('на одном', 'на\u00a0одном')}</h1>
          <div className="desk__row">
            {/* Прямой ответ «что это» — словами, по которым сайт ищут (CLAUDE.md §7.1) */}
            <p className="desk__lead">{HOME_COPY.lead}</p>
            <div className="desk__cta">
              <div className="desk__actions">
                <a href={primaryCtaHref(signupHref('home'))} className="desk__main" data-goal="cta_click" data-goal-source="hero">
                  {primaryCtaLabel('Попробовать бесплатно')}
                </a>
                <button type="button" className="desk__ghost" ref={sitButton} onClick={sit}>
                  {HOME_COPY.sit}
                </button>
              </div>
              {/* Оффер раннего доступа — только до запуска: после него кнопка ведёт на регистрацию */}
              {WAITLIST_MODE && (
                <p className="desk__offer">
                  {WAITLIST_OFFER_SHORT} <SeatsCounter />
                </p>
              )}
            </div>
          </div>
        </div>
        <DeskScene stage={stage} onStage={goStage} onOpen={open}>
          <DeskMonitor {...win} onSit={sit} />
        </DeskScene>
      </section>

      <section className="desk-seat" hidden={view !== 'seat'} data-nosnippet>
        <div>
          <button type="button" className="desk__ghost" ref={backButton} onClick={() => setView('desk')}>
            {HOME_COPY.back}
          </button>
          {view === 'seat' && <AppWindow {...win} />}
        </div>
      </section>

      <div className="desk-stages" role="group" aria-label="Этапы стройки">
        {DESK.stages.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={i === stage} onClick={() => goStage(i)}>
            <b>{s.name}</b>
            {s.sub}
          </button>
        ))}
      </div>

      {/* В разметке лежат все пять пояснений: поисковику нужен текст каждого этапа, а не одного */}
      <div className="desk-note" id="stages">
        {DESK.stages.map((s, i) => (
          <div className="desk-note__in" key={s.name} hidden={i !== stage}>
            <h2>{s.title}</h2>
            <div>
              <p>{s.text}</p>
              <ul>
                {s.modules.map((id) => (
                  <li key={id}>{byId.get(id)?.name}</li>
                ))}
              </ul>
              <small>{HOME_COPY.example}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
