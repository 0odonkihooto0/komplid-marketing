'use client';

import { monthly, rub } from '@/lib/home/price-model';
import type { Plan, SectionsData } from '@/lib/home/types';
import { primaryCtaHref, primaryCtaLabel, signupHref, WAITLIST_MODE } from '@/lib/waitlist';

type Price = SectionsData['price'];

/** «до 10 человек» или «1 человек»: число крупно, слово под ним */
function Limit({ count, one, many }: { count: number; one: string; many: string }) {
  return (
    <div>
      <b>{count === 1 ? '1' : `до ${count}`}</b>
      {count === 1 ? one : many}
    </div>
  );
}

interface CardProps {
  price: Price;
  plan: Plan;
  /** Сколько человек выбрано ползунком; 0 — «больше, чем в старшем тарифе» */
  people: number;
  year: boolean;
}

/** Итог подбора: тариф, цена и лимиты. Тёмная карточка в обеих темах. */
export function PlanCard({ price, plan, people, year }: CardProps) {
  const month = monthly(plan, year, price.yearOff);
  const sum = [
    year ? `${rub(month * 12)} ₽ за год` : '',
    people > 1 ? `${rub(month / people)} ₽ на человека` : '',
  ].filter(Boolean);
  // Тариф по счёту и договору пробного периода не имеет: после запуска его кнопка ведёт к контактам
  const byInvoice = !WAITLIST_MODE && plan.price === 0;

  return (
    <div className="cost-plan" aria-live="polite">
      <span>Вам подходит тариф</span>
      <h3 className="cost-plan__name">«{plan.name}»</h3>
      <span>{plan.who}</span>
      {plan.price ? (
        <>
          <div className="cost-plan__price">
            <b>{rub(month)} ₽</b>
            <span>в месяц{year ? ' при оплате за год' : ''}</span>
          </div>
          <p className="cost-plan__sum">{sum.join(' · ')}</p>
          <div className="cost-plan__limits">
            <Limit count={plan.seats} one="человек" many="человек" />
            <Limit count={plan.objects} one="объект" many="объектов" />
            <div>
              <b>{plan.storage}</b>под файлы
            </div>
            <div>
              <b>{plan.assistant}</b>вопросов ассистенту в месяц
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="cost-plan__price">
            <b>по счёту</b>
          </div>
          <p className="cost-plan__sum">Люди, объекты и место под файлы — без ограничений.</p>
          <p>{plan.extra}</p>
          {/* То, чего в приложении ещё нет, — отдельной строкой и без сроков (CLAUDE.md §21) */}
          <p>{plan.soon}</p>
        </>
      )}
      <div className="cost-plan__foot">
        <a href={byInvoice ? '/company/contact' : primaryCtaHref(signupHref('home'))} className="hs-btn hs-btn--main" data-goal="cta_click" data-goal-source="pricing">
          {byInvoice ? 'Обсудить условия' : primaryCtaLabel('Попробовать бесплатно')}
        </a>
        {plan.price > 0 && <span>{WAITLIST_MODE ? price.trial : price.trialLive}</span>}
      </div>
    </div>
  );
}

interface TableProps {
  price: Price;
  chosen: Plan;
  year: boolean;
  onPick: (plan: Plan) => void;
}

/** Все тарифы одной таблицей: общее сказано один раз над ней, здесь — только различия */
export function PlanTable({ price, chosen, year, onPick }: TableProps) {
  /** Предел тарифа; у безлимитного на телефоне вместо слов — знак: колонка узкая */
  const limit = (n: number) =>
    n ? (
      String(n)
    ) : (
      <>
        <span className="cost-table__long">без ограничений</span>
        <span className="cost-table__short" title="без ограничений">
          ∞
        </span>
      </>
    );
  return (
    <div className="cost-table-wrap">
      <table className="cost-table">
        <thead>
          <tr>
            <th>Тариф</th>
            <th>Люди</th>
            <th>Объекты</th>
            <th>Место под файлы</th>
            <th>Вопросов ассистенту в месяц</th>
            <th>Цена в месяц</th>
          </tr>
        </thead>
        <tbody>
          {price.plans.map((p) => (
            <tr key={p.id} data-on={p.id === chosen.id} onClick={() => onPick(p)}>
              <td>
                {/* Название — кнопка: строку таблицы с клавиатуры не выбрать, а читалка экрана
                    не скажет, какая выбрана. Нажатие всплывает к строке, своего обработчика нет. */}
                <button type="button" className="cost-table__pick" aria-pressed={p.id === chosen.id}>
                  {p.name}
                </button>
                <small>{p.who}</small>
              </td>
              <td>{limit(p.seats)}</td>
              <td>{limit(p.objects)}</td>
              <td>{p.storage}</td>
              <td>{p.assistant}</td>
              <td>{p.price ? `${rub(monthly(p, year, price.yearOff))} ₽` : 'по счёту'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
