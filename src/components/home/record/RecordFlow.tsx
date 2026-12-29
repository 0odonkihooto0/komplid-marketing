'use client';

import { AppScreen } from '@/components/app-window/AppScreen';
import { DESK, HOME_COPY } from '@/lib/home/data';
import { screenAt, updatesAt } from '@/lib/home/record-model';
import { primaryCtaHref, signupHref, WAITLIST_MODE } from '@/lib/waitlist';
import { RecordWall } from './RecordWall';
import { useRecordFlow } from './useRecordFlow';

const R = DESK.record;

/**
 * «Записали один раз, увидели все» (вариант 7а): запись смены расходится по окнам системы.
 * На широком экране — форма, провода и стена окон; на узком форма и провода скрыты,
 * а обновления встают списком над плитками.
 */
export function RecordFlow() {
  const flow = useRecordFlow();
  const { step } = flow;
  const current = R.steps[step];
  const screen = flow.opened ? screenAt(DESK, flow.opened, step) : undefined;

  return (
    <section className="rec" id="zapis" onKeyDown={(e) => e.key === 'Escape' && flow.opened && flow.close()}>
      <div className="rec__in">
        <div className="rec__copy">
          <h2 className="rec__title">{HOME_COPY.recordTitle}</h2>
          <p className="rec__lead">{HOME_COPY.recordLead}</p>
          <div className="rec__actions">
            <button type="button" className="rec__btn" onClick={flow.next}>
              {current?.button}
            </button>
            <a href={primaryCtaHref(signupHref('home'))} className="rec__btn rec__btn--ghost" data-goal="cta_click" data-goal-source="record">
              {/* Короткая подпись, как в шапке; после запуска кнопка ведёт на регистрацию — и зовёт туда же */}
              {WAITLIST_MODE ? 'Ранний доступ' : 'Попробовать'}
            </a>
          </div>
          <p className="rec__say" aria-live="polite">
            {current?.say}
          </p>
          {/* Окна и цифры вымышлены — подпись «пример» рядом с каждым макетом (src/lib/home/data.ts, CLAUDE.md §21) */}
          <p className="rec__note">{HOME_COPY.example}</p>
        </div>

        <div className="rec__stage" ref={flow.stage} data-nosnippet>
          <svg className="rec-wires" aria-hidden="true">
            {R.updates.map((u, i) => (
              <path key={u.module} pathLength={1} d={flow.paths[i] ?? ''} data-on={u.step <= step} />
            ))}
          </svg>
          <div className="rec-form">
            <p>Журналы, день</p>
            <h3>Запись смены</h3>
            {R.form.map(([name, value]) => (
              <div className="rec-form__field" key={name}>
                <span>{name}</span>
                {value}
              </div>
            ))}
            <button type="button" data-done={step > 0} onClick={flow.send}>
              {step ? 'Записано в 17:40' : 'Записать смену'}
            </button>
          </div>
          <RecordWall step={flow.tileStep} sent={step > 0} onOpen={flow.openTile} />
          <div className="rec-feed">
            {updatesAt(R, step).map((u, i) => (
              <article className="rec-card" key={u.module} style={u.step <= flow.shown ? { animation: 'none' } : { animationDelay: `${(i % 4) * 140}ms` }}>
                <header>
                  <span>{u.kind}</span>
                  {u.chip && (
                    <span className="appw-chip" data-tone={u.tone}>
                      {u.chip}
                    </span>
                  )}
                </header>
                <h3>{u.title}</h3>
                {u.text}
              </article>
            ))}
          </div>
          {screen && (
            <div className="rec-open">
              <div className="rec-open__head">
                <span>{screen.name}</span>
                <button type="button" ref={flow.closeButton} onClick={flow.close}>
                  Закрыть
                </button>
              </div>
              <div className="appw__view">
                <AppScreen module={screen} crumb={DESK.object} today={DESK.today} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
