'use client';

import { useId, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { SECTIONS } from '@/lib/home/data';
import { fitPlan, stopIndex, stopLabel } from '@/lib/home/price-model';
import type { Plan } from '@/lib/home/types';
import { PlanCard, PlanTable } from './PriceParts';

const P = SECTIONS.price;
const fill = (index: number, length: number) => ({ '--fill': `${(index / (length - 1)) * 100}%` }) as CSSProperties;
/** Пределы старшего тарифа с лимитом — для подписи крайнего деления «больше …» */
const MAX_SEATS = Math.max(...P.plans.map((p) => p.seats));
const MAX_OBJECTS = Math.max(...P.plans.map((p) => p.objects));

/**
 * «Сколько стоит»: два ползунка подбирают тариф по лимитам приложения, ниже — все
 * шесть тарифов таблицей. Заменило блок «Две точки входа», пакеты специалиста
 * и четыре карточки, где одни и те же строки повторялись в каждой.
 */
export function PriceFinder() {
  const [people, setPeople] = useState(stopIndex(P.people, P.start.people));
  const [objects, setObjects] = useState(stopIndex(P.objects, P.start.objects));
  const [year, setYear] = useState(false);
  const peopleId = useId();
  const objectsId = useId();

  const headcount = P.people[people] ?? 0;
  const sites = P.objects[objects] ?? 0;
  const plan = fitPlan(P.plans, headcount, sites);
  if (!plan) return null;

  /** Щелчок по строке таблицы ставит ползунки на лимиты этого тарифа */
  const pick = (p: Plan) => {
    setPeople(stopIndex(P.people, p.seats));
    setObjects(stopIndex(P.objects, p.objects));
  };

  return (
    <section className="hs cost" id="price">
      <div className="hs__in">
        <div className="cost__head">
          <div>
            <h2 className="hs__title">{P.title}</h2>
            <p className="hs__lead">{P.lead}</p>
          </div>
          <div className="hs-tabs" role="group" aria-label="Период оплаты">
            <button type="button" aria-pressed={!year} onClick={() => setYear(false)}>
              Помесячно
            </button>
            <button type="button" aria-pressed={year} onClick={() => setYear(true)}>
              За год, −{P.yearOff}%
            </button>
          </div>
        </div>

        <div className="cost__grid">
          <div className="cost-pick">
            <div>
              <label htmlFor={peopleId}>Сколько человек работает в системе</label>
              <output htmlFor={peopleId}>{stopLabel(headcount, ['человек', 'человека', 'человек'], MAX_SEATS)}</output>
              <input id={peopleId} type="range" min={0} max={P.people.length - 1} step={1} value={people} style={fill(people, P.people.length)} onChange={(e) => setPeople(Number(e.target.value))} />
            </div>
            <div>
              <label htmlFor={objectsId}>Сколько объектов идёт одновременно</label>
              <output htmlFor={objectsId}>{stopLabel(sites, ['объект', 'объекта', 'объектов'], MAX_OBJECTS)}</output>
              <input id={objectsId} type="range" min={0} max={P.objects.length - 1} step={1} value={objects} style={fill(objects, P.objects.length)} onChange={(e) => setObjects(Number(e.target.value))} />
            </div>
            <p className="cost-pick__note">{P.guests}</p>
          </div>
          <PlanCard price={P} plan={plan} people={headcount} year={year} />
        </div>

        <PlanTable price={P} chosen={plan} year={year} onPick={pick} />

        <p className="cost__notes">
          {P.solo.text}{' '}
          {P.solo.links.map(([label, href], i) => (
            <span key={href}>
              {i > 0 && ', '}
              <Link href={href}>{label}</Link>
            </span>
          ))}
          . {P.notes.join(' ')}
        </p>
      </div>
    </section>
  );
}
