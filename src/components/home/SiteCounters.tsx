import { heroCounters } from '@/lib/home-data';

/**
 * Счётчики под героем — четыре довода, которые можно проверить: открытая база
 * нормативов, все модули в любом тарифе, акты по формам приказа и бесплатные
 * гости.
 *
 * Значения собирает heroCounters() (src/lib/home-data.ts): своих чисел здесь нет
 * намеренно — цифра на первом экране не должна расходиться с секциями ниже
 * (CLAUDE.md §21). Число документов приходит снаружи, из реестра корпуса.
 */
export function SiteCounters({ normativCount }: { normativCount: number }) {
  return (
    <div className="counters">
      {heroCounters(normativCount).map((counter) => (
        <div key={counter.label}>
          <div className="counter-value">{counter.value}</div>
          <div className="counter-label">{counter.label}</div>
        </div>
      ))}
    </div>
  );
}
