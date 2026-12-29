'use client';

import { useEffect, useRef, useState } from 'react';
import { DESK } from '@/lib/home/data';
import { useRecordWires } from './useRecordWires';

const R = DESK.record;
const WIRED = R.updates.map((u) => u.module);
/** Столько летит провод до окна — раньше цифры в плитке менять нельзя */
const WIRE_MS = 650;
/** Через столько блок показывает первый шаг сам, если человек дошёл до него и ничего не нажал */
const AUTO_MS = 3000;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Состояние блока «Записали один раз, увидели все»: шаг записи, отставание цифр
 * в плитках от проводов, открытое окно и фокус.
 */
export function useRecordFlow() {
  const [step, setStep] = useState(0);
  /** Шаг, до которого дошли цифры в плитках */
  const [tileStep, setTileStep] = useState(0);
  /** Шаг, обновления которого уже показаны в списке: новые появляются с анимацией */
  const [shown, setShown] = useState(0);
  const [opened, setOpened] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lastTile = useRef<HTMLButtonElement | null>(null);
  const touched = useRef(false);
  const timer = useRef(0);
  const paths = useRecordWires(stage, WIRED);

  /** Форма и провода видны только на широком экране */
  const wide = () => Boolean(stage.current?.querySelector<HTMLElement>('.rec-form')?.offsetWidth);

  const go = (next: number) => {
    const back = next < step;
    setShown(back ? 0 : step);
    setStep(next);
    setOpened(null);
    window.clearTimeout(timer.current);
    if (back || reducedMotion() || !wide()) setTileStep(next);
    else timer.current = window.setTimeout(() => setTileStep(next), WIRE_MS);
  };

  // Первый шаг — сам, когда блок на экране. Через ref, чтобы таймер вызвал свежую go
  const latestGo = useRef(go);
  latestGo.current = go;
  useEffect(() => {
    const node = stage.current;
    if (!node || reducedMotion()) return;
    let wait = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        wait = window.setTimeout(() => !touched.current && latestGo.current(1), AUTO_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(wait);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!opened) return;
    closeButton.current?.focus({ preventScroll: true });
    if (!wide()) closeButton.current?.scrollIntoView({ block: 'nearest' });
  }, [opened]);

  return {
    step,
    tileStep,
    shown,
    opened,
    paths,
    stage,
    closeButton,
    /** Следующий шаг по главной кнопке; после последнего — снова первый */
    next: () => {
      touched.current = true;
      go((step + 1) % R.steps.length);
    },
    /** Кнопка в форме записи: работает только до записи */
    send: () => {
      touched.current = true;
      if (step === 0) go(1);
    },
    openTile: (id: string, tile: HTMLButtonElement) => {
      touched.current = true;
      lastTile.current = tile;
      setOpened(id);
    },
    close: () => {
      setOpened(null);
      lastTile.current?.focus({ preventScroll: true });
    },
  };
}
