'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { AppWindow, type AppWindowProps } from '@/components/app-window/AppWindow';
import { DESK } from '@/lib/home/data';
import { useElementScale, useMediaQuery } from '@/lib/use-media';
import { DeskSheets } from './DeskSheets';

/** Рисунки стола собирает scripts/build-desk-svg.mjs */
const IMG = '/images/home/desk/';

/** Неподвижный предмет на столе; место и размер — в home-desk.css по имени */
function Thing({ name, width, height }: { name: string; width: number; height: number }) {
  return (
    <div className={`desk__item desk__${name}`}>
      <Image src={`${IMG}${name}.svg`} alt="" width={width} height={height} loading="eager" />
    </div>
  );
}

/**
 * Монитор: внутри — живое окно приложения, уменьшенное целиком под ширину экрана.
 * На телефоне пункты меню мельче пальца, поэтому окно там не принимает нажатия,
 * а поверх лежит кнопка, которая открывает программу крупно.
 */
export function DeskMonitor({ onSit, ...win }: AppWindowProps & { onSit: () => void }) {
  const screen = useRef<HTMLDivElement>(null);
  const scale = useElementScale(screen, 960);
  const phone = useMediaQuery('(max-width: 640px)');
  return (
    <div className="desk__item desk__monitor">
      <div className="desk__screen" ref={screen}>
        <AppWindow {...win} inert={phone} style={scale ? ({ '--k': scale } as CSSProperties) : undefined} />
        <button type="button" className="desk__tap" aria-label="Монитор: открыть программу крупно" onClick={onSit} />
      </div>
    </div>
  );
}

interface Props {
  stage: number;
  onStage: (index: number) => void;
  /** Открыть модуль в мониторе по щелчку на предмете */
  onOpen: (id: string) => void;
  /** Монитор — его собирает DeskHero, которому нужны те же пропсы для полноразмерного окна */
  children: ReactNode;
}

/**
 * Стол инженера ПТО. Порядок узлов — порядок слоёв: сначала стена и полка,
 * потом дом, монитор, бумаги и мелкие предметы поверх.
 */
export function DeskScene({ stage, onStage, onOpen, children }: Props) {
  return (
    <div className="desk__scene" data-nosnippet>
      <div className="desk__in">
        <div className="desk__wood" />
        <div className="desk__item desk__shelf" />
        <button type="button" className="desk__item desk__binders" aria-label="Папки: открыть исполнительную на мониторе" onClick={() => onOpen('02')}>
          <Image src={`${IMG}binders.svg`} alt="" width={108} height={84} loading="eager" />
        </button>
        <button type="button" className="desk__item desk__helmet" aria-label="Каска: открыть охрану труда на мониторе" onClick={() => onOpen('15')}>
          <Image src={`${IMG}helmet.svg`} alt="" width={122} height={76} loading="eager" />
        </button>
        <button type="button" className="desk__item desk__house" aria-label="Макет дома: следующий этап" onClick={() => onStage((stage + 1) % DESK.stages.length)}>
          {DESK.stages.map((s, i) => (
            <Image key={s.name} src={`${IMG}house-${i + 1}.svg`} alt="" width={900} height={582} data-on={i === stage} loading="eager" />
          ))}
        </button>
        {children}
        <DeskSheets stage={stage} onStage={onStage} />
        <button type="button" className="desk__item desk__phone" aria-label="Телефон прораба: открыть журнал на мониторе" onClick={() => onOpen('05')}>
          <span>
            <b>{DESK.phone.title}</b>
            {DESK.phone.fields.map((field) => (
              <i key={field}>{field}</i>
            ))}
            <em>{DESK.phone.button}</em>
          </span>
        </button>
        <Thing name="pencil" width={116} height={16} />
        <Thing name="keyboard" width={330} height={46} />
        <Thing name="mouse" width={34} height={26} />
        <Thing name="mug" width={76} height={66} />
      </div>
    </div>
  );
}
