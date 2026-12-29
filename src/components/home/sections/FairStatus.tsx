import { SECTIONS } from '@/lib/home/data';
import { WAITLIST_MODE } from '@/lib/waitlist';

function Column({ title, items, soon }: { title: string; items: [string, string][]; soon?: boolean }) {
  return (
    <div className={soon ? 'fair__col fair__col--soon' : 'fair__col'}>
      <h3>{title}</h3>
      <ul>
        {items.map(([name, note]) => (
          <li key={name}>
            <span>
              {name}
              {note && <small>{note}</small>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * «Что уже работает, а что ещё нет» — работающее и обещанное раздельно (CLAUDE.md §21).
 * Заменило полосу «Что берём на себя» и блок «Что пока в разработке». Левая колонка —
 * только поставленное (docs/memory/app-feature-reality.md); сроков справа не называем.
 */
export function FairStatus() {
  const { title, lead, leadLive, now, soon, note } = SECTIONS.fair;

  return (
    <section className="hs fair" id="fair">
      <div className="hs__in">
        <div className="hs__head">
          <h2 className="hs__title">{title}</h2>
          <p className="hs__lead">{WAITLIST_MODE ? lead : leadLive}</p>
        </div>
        <div className="fair__grid">
          <Column title={now.title} items={now.items} />
          <Column title={soon.title} items={soon.items} soon />
        </div>
        <p className="fair__note">{note}</p>
      </div>
    </section>
  );
}
