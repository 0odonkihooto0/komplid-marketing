'use client';

import { useState } from 'react';
import { SECTIONS } from '@/lib/home/data';
import { ACT_STEP, lineState } from '@/lib/home/act-model';

const ACT = SECTIONS.people.act;
const GAP = ACT.signers.findIndex((s) => s.gap);

/**
 * Акт с пятью строками подписей и проверка перед отправкой — по шагам:
 * отказ из-за приказа, исправление, подписи. Подписанты — по тексту формы
 * приказа 344/пр (src/lib/formy-data.ts), поведение проверки — по коду приложения.
 */
export function ActSigning() {
  const [step, setStep] = useState<number>(ACT_STEP.draft);
  const [current, setCurrent] = useState(0);
  // Печати появляются один раз — при отправке, а не при каждом щелчке по строке
  const [fresh, setFresh] = useState(false);
  const signer = ACT.signers[current];
  const phase = ACT.steps[step];

  const advance = () => {
    const next = (step + 1) % ACT.steps.length;
    setStep(next);
    setFresh(true);
    // Отказ: сразу показываем строку, из-за которой акт не ушёл
    if (next === ACT_STEP.refused && GAP >= 0) setCurrent(GAP);
  };

  return (
    <div className="ppl__grid">
      <div className="ppl__table" data-nosnippet>
        <div className="act">
          <div className="act__head">
            <h3>{ACT.name}</h3>
            <small>пример</small>
          </div>
          <p className="act__sub">{ACT.sub}</p>
          <div role="group" aria-label="Строки подписей" data-fresh={fresh}>
            {ACT.signers.map((s, i) => {
              const [tone, text] = lineState(s, step, ACT.waiting);
              return (
                <button
                  key={s.role}
                  type="button"
                  className="act__line"
                  aria-pressed={i === current}
                  data-alarm={step === ACT_STEP.refused && i === GAP}
                  onClick={() => {
                    setCurrent(i);
                    setFresh(false);
                  }}
                >
                  <span>{i + 1}</span>
                  <span>
                    <b>{s.role}</b>
                    <small>{s.who}</small>
                  </span>
                  <span className="act__state" data-tone={tone} style={{ animationDelay: `${i * 160}ms` }}>
                    {text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="ppl-side">
        <div className="ppl-run">
          <p aria-live="polite">{phase?.say}</p>
          <button type="button" className="hs-btn hs-btn--main" onClick={advance}>
            {phase?.button}
          </button>
        </div>
        {signer && (
          <div className="ppl-who" aria-live="polite">
            <h3>
              Строка {current + 1}. {signer.role}
            </h3>
            <dl>
              <div>
                <dt>Кто подписывает в примере</dt>
                <dd>
                  {signer.who}
                  {signer.guest && ' — внешний участник'}
                </dd>
              </div>
              <div>
                <dt>Что подтверждает подпись</dt>
                <dd>{signer.confirms}</dd>
              </div>
              <div>
                <dt>Откуда «Комплид» берёт подписанта</dt>
                <dd>{signer.from}</dd>
              </div>
              <div>
                <dt>Нужна ли подпись</dt>
                <dd>{signer.need}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
