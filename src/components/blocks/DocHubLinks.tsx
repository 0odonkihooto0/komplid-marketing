import Link from 'next/link';
import { docHubsFor } from '@/lib/doc-hubs';

/**
 * Блок «Всё про документ» — остальные страницы сайта об этом же документе:
 * форма, бланк, статья, термин, пункт СП, XML-схема, калькулятор.
 * Данные — src/lib/doc-hubs.ts. Страница вне узлов блока не получает.
 */
export function DocHubLinks({ path }: { path: string }) {
  const hubs = docHubsFor(path);
  if (hubs.length === 0) return null;

  return (
    <>
      {hubs.map(({ hub, links }) => (
        <section key={hub.id} className="section doc-hub" aria-labelledby={`doc-hub-${hub.id}`}>
          <div className="wrap">
            <span className="eyebrow-ref">Всё по документу</span>
            <h2 id={`doc-hub-${hub.id}`} className="doc-hub__title">
              Всё про {hub.title}
            </h2>
            <ul className="doc-hub__grid">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="doc-hub__card">
                    <span className="doc-hub__kind">{link.kind}</span>
                    <span className="doc-hub__label">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
