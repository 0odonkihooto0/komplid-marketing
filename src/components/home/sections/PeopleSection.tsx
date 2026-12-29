import { SECTIONS } from '@/lib/home/data';
import { ActSigning } from './ActSigning';

/**
 * «Акт не уйдёт на подпись неготовым» и двенадцать ролей пространства.
 * Заменило блок «Роли», который описывал прототип, а не приложение: там было
 * десять ролей, шесть разделов прав и восемь сторон, часть утверждений неверна
 * (docs/memory/roles-reality.md). Здесь — только проверенное по коду.
 */
export function PeopleSection() {
  const { title, lead, roles, facts } = SECTIONS.people;

  return (
    <section className="hs ppl" id="roles">
      <div className="hs__in">
        <div className="hs__head">
          <h2 className="hs__title">{title}</h2>
          <p className="hs__lead">{lead}</p>
        </div>

        <ActSigning />

        <div className="ppl-roles">
          <div>
            <h3>{roles.title}</h3>
            <p>{roles.text}</p>
            <ul className="ppl-chips">
              {roles.staff.map((role) => (
                <li key={role} data-free="false">
                  {role}
                </li>
              ))}
              {roles.guests.map((role) => (
                <li key={role} data-free="true">
                  {role}
                </li>
              ))}
            </ul>
            <ul className="ppl-chips ppl-chips--legend" aria-label="Обозначения">
              <li data-free="false">{roles.legend[0]}</li>
              <li data-free="true">{roles.legend[1]}</li>
            </ul>
          </div>
          <div>
            <ul className="ppl-facts">
              {facts.map(([name, text]) => (
                <li key={name}>
                  <b>{name}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
