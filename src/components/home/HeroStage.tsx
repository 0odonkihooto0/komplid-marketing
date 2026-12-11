'use client';

import { useEffect, useRef, useState } from 'react';
import type { HeroStep } from '@/lib/home-data';
import { HeroShot, type ThemedShot } from './HeroShot';
import { reachGoal } from '@/lib/metrika';

/** Сколько шаг стоит на экране, прежде чем сменится сам. */
const STEP_MS = 4200;

/** Какой кадр окна показывать на каждом шаге: запись смены окна не меняет. */
const WEB_FRAME_BY_STEP = [0, 0, 1] as const;

/** Строка адреса в рамке браузера — по кадру окна. */
const WEB_ADDRESS = [
  'ЖК «Северный», корпус 4 / ИД / документы',
  'ЖК «Северный», корпус 4 / ИД / акт КС-2-002',
] as const;

// Ширины без vw: тогда next/image кладёт в srcset и самые мелкие варианты,
// и на телефоне, где окно скрыто, «приоритетный» снимок весит сотни байт.
const WEB_SIZES = '(max-width: 760px) 1px, (max-width: 1200px) 870px, 760px';
const PHONE_SIZES = '(max-width: 760px) 300px, 204px';

interface HeroStageProps {
  steps: readonly HeroStep[];
  phone: ThemedShot[];
  web: ThemedShot[];
}

/**
 * Сцена первого экрана: телефон с записью смены и окно с актами.
 *
 * Шаги сменяются сами, пока человек не выбрал шаг щелчком, — после этого
 * автосмена выключается насовсем: отнимать у человека экран, который он сам
 * открыл, нельзя. На время наведения и фокуса смена приостанавливается.
 * При системной настройке «меньше движения» автосмены нет вовсе.
 * Без JS сцена остаётся на первом шаге — он собран так, чтобы читаться одному.
 */
export function HeroStage({ steps, phone, web }: HeroStageProps) {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const paused = useRef(false);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      if (paused.current || document.hidden) return;
      setStep((current) => (current + 1) % steps.length);
    }, STEP_MS);

    return () => window.clearInterval(id);
  }, [auto, steps.length]);

  const webFrame = WEB_FRAME_BY_STEP[step] ?? 0;
  const active = steps[step];

  return (
    <div
      className="hero-show"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <ol className="hero-steps">
        {steps.map((item, index) => (
          <li key={item.no}>
            <button
              type="button"
              className="hero-step"
              aria-pressed={index === step}
              onClick={() => {
                setStep(index);
                setAuto(false);
                reachGoal('hero_step', { step: item.no });
              }}
            >
              <span className="hero-step__no">{item.no}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="hero-stage">
        <div className="browser-frame hero-window">
          <div className="browser-frame__bar">
            <span className="browser-frame__dot" />
            <span className="browser-frame__dot" />
            <span className="browser-frame__dot" />
            <span className="browser-frame__url">{WEB_ADDRESS[webFrame]}</span>
          </div>
          <div className="hero-window__viewport">
            {web.map((shot, index) => (
              <div key={shot.alt} className="hero-frame" data-active={index === webFrame}>
                <HeroShot shot={shot} sizes={WEB_SIZES} priority={index === 0} />
              </div>
            ))}
          </div>
        </div>

        <div className="hero-phone" data-lit={step === 0}>
          <div className="hero-phone__screen">
            {phone.map((shot, index) => (
              <div key={shot.alt} className="hero-frame" data-active={index === step}>
                <HeroShot shot={shot} sizes={PHONE_SIZES} priority={index === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Пока шаги листаются сами, подпись не объявляется скринридеру:
          иначе он перебивал бы чтение страницы каждые несколько секунд. */}
      {active && (
        <p className="hero-caption" aria-live={auto ? 'off' : 'polite'}>
          <span className="hero-caption__no">{active.no}</span>
          {active.caption}
        </p>
      )}
    </div>
  );
}
