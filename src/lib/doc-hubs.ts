/**
 * Узлы по типам документов — всё, что сайт знает об одном документе, связанное
 * между собой: форма, бланк, статья, термин, пункт СП, XML-схема, калькулятор.
 *
 * Зачем (план маркетинга 10.12.2026, очередь 2): человек пришёл на бланк АОСР из
 * поиска и не видел, что рядом есть разбор формы, пункт СП и схема XML; поисковик
 * не видел, что эти страницы — об одном. Отдельных адресов-узлов не заводим:
 * они конкурировали бы в выдаче с /formy/aosr и /shablony/aosr. Вместо этого
 * каждая страница документа показывает блок со всеми остальными (DocHubLinks).
 *
 * Здесь только адреса и подписи — фактов о документах нет, их держат сами страницы.
 * Что каждый адрес существует, проверяет тест по sitemap.
 */

export type DocLinkKind =
  | 'Форма'
  | 'Бланк'
  | 'Статья'
  | 'Термин'
  | 'Норматив'
  | 'Схема XML'
  | 'Калькулятор';

export interface DocLink {
  kind: DocLinkKind;
  href: string;
  label: string;
}

export interface DocHub {
  id: string;
  /** Как документ назван в заголовке блока: «Всё про …» */
  title: string;
  links: readonly DocLink[];
}

export const DOC_HUBS: readonly DocHub[] = [
  {
    id: 'aosr',
    title: 'акт освидетельствования скрытых работ',
    links: [
      { kind: 'Форма', href: '/formy/aosr', label: 'АОСР: кто подписывает и что прикладывать' },
      { kind: 'Бланк', href: '/shablony/aosr', label: 'Бланк АОСР в Word' },
      { kind: 'Статья', href: '/blog/skachat-shablon-aosr', label: 'Как заполнить АОСР и где ошибаются' },
      { kind: 'Термин', href: '/glossariy/aosr', label: 'АОСР простыми словами' },
      { kind: 'Термин', href: '/glossariy/skrytye-raboty', label: 'Какие работы считаются скрытыми' },
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-6-13', label: 'СП 48.13330.2019, п. 6.13' },
      { kind: 'Схема XML', href: '/isup/aosr', label: 'XSD-схема АОСР' },
    ],
  },
  {
    id: 'aook',
    title: 'акт освидетельствования ответственных конструкций',
    links: [
      { kind: 'Форма', href: '/formy/aook', label: 'АООК: кто подписывает и когда оформляется' },
      { kind: 'Бланк', href: '/shablony/aook', label: 'Бланк АООК в Word' },
      { kind: 'Термин', href: '/glossariy/aook', label: 'АООК простыми словами' },
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-6-14', label: 'СП 48.13330.2019, п. 6.14' },
      { kind: 'Схема XML', href: '/isup/aook', label: 'XSD-схема АООК' },
    ],
  },
  {
    id: 'ozhr',
    title: 'общий журнал работ',
    links: [
      { kind: 'Форма', href: '/formy/ozhr', label: 'Общий журнал работ: кто ведёт и что вносит' },
      { kind: 'Бланк', href: '/shablony/ozr', label: 'Бланк общего журнала работ' },
      { kind: 'Статья', href: '/blog/ozr-s-telefona', label: 'Как вести журнал с телефона' },
      { kind: 'Термин', href: '/glossariy/ozhr', label: 'ОЖР простыми словами' },
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-7-6', label: 'СП 48.13330.2019, п. 7.6' },
      { kind: 'Схема XML', href: '/isup/ozhr', label: 'XSD-схема общего журнала работ' },
    ],
  },
  {
    id: 'zhvk',
    title: 'журнал входного контроля',
    links: [
      { kind: 'Бланк', href: '/shablony/zhurnal-vhodnogo-kontrolya', label: 'Бланк журнала входного контроля' },
      { kind: 'Схема XML', href: '/isup/zhvk', label: 'XSD-схема журнала входного контроля' },
    ],
  },
  {
    id: 'beton',
    title: 'бетонные работы',
    links: [
      { kind: 'Форма', href: '/formy/zhurnal-betonnyh-rabot', label: 'Журнал бетонных работ: что вносится' },
      { kind: 'Бланк', href: '/shablony/zhurnal-betonnyh-rabot', label: 'Бланк журнала бетонных работ' },
      { kind: 'Форма', href: '/formy/protokol-prochnosti', label: 'Протокол контроля прочности бетона' },
      { kind: 'Термин', href: '/glossariy/protokol-prochnosti', label: 'Протокол прочности простыми словами' },
      { kind: 'Норматив', href: '/normativ/sp-70-13330-2012/p-5-18', label: 'СП 70.13330.2012, п. 5.18' },
      { kind: 'Норматив', href: '/normativ/sp-70-13330-2012/p-5-25', label: 'СП 70.13330.2012, п. 5.25' },
      { kind: 'Калькулятор', href: '/kalkulyator/obem-betona', label: 'Объём бетона' },
    ],
  },
  {
    id: 'geodeziya',
    title: 'геодезическую разбивку и исполнительные схемы',
    links: [
      { kind: 'Форма', href: '/formy/ispolnitelnaya-shema', label: 'Исполнительная схема: кто подписывает' },
      { kind: 'Термин', href: '/glossariy/ispolnitelnaya-shema', label: 'Исполнительная схема простыми словами' },
      { kind: 'Бланк', href: '/shablony/aogroks', label: 'Бланк акта геодезической разбивочной основы' },
      { kind: 'Бланк', href: '/shablony/aroks', label: 'Бланк акта разбивки осей' },
      { kind: 'Норматив', href: '/normativ/sp-126-13330-2017/p-5-12', label: 'СП 126.13330.2017, п. 5.12' },
      { kind: 'Схема XML', href: '/isup/aogroks', label: 'XSD-схема акта геодезической разбивочной основы' },
    ],
  },
  {
    id: 'kotlovan',
    title: 'котлован и основание',
    links: [
      { kind: 'Бланк', href: '/shablony/akt-osmotra-kotlovanov', label: 'Бланк акта осмотра котлована' },
      { kind: 'Норматив', href: '/normativ/sp-45-13330-2017/p-6-4', label: 'СП 45.13330.2017, п. 6.4' },
      { kind: 'Калькулятор', href: '/kalkulyator/kotlovan', label: 'Объём котлована и траншеи' },
    ],
  },
  {
    id: 'svai',
    title: 'сваи',
    links: [
      { kind: 'Бланк', href: '/shablony/zhurnal-pogruzheniya-svay', label: 'Журнал погружения свай' },
      { kind: 'Бланк', href: '/shablony/akt-priemki-skvazhiny-svai', label: 'Акт приёмки скважины сваи' },
      { kind: 'Бланк', href: '/shablony/akt-priemki-svai', label: 'Акт освидетельствования и приёмки сваи' },
      { kind: 'Бланк', href: '/shablony/akt-ispytaniya-svai', label: 'Акт испытания сваи' },
    ],
  },
  {
    id: 'ks',
    title: 'закрытие работ: КС-2, КС-3, КС-6а',
    links: [
      { kind: 'Бланк', href: '/shablony/ks2', label: 'Бланк КС-2' },
      { kind: 'Бланк', href: '/shablony/ks3', label: 'Бланк КС-3' },
      { kind: 'Бланк', href: '/shablony/ks6a', label: 'Бланк КС-6а' },
      { kind: 'Калькулятор', href: '/kalkulyator/ks2-ndsfree', label: 'КС-2 с НДС и без НДС' },
      { kind: 'Калькулятор', href: '/kalkulyator/garantiynoe-uderzhanie', label: 'Гарантийное удержание' },
      { kind: 'Калькулятор', href: '/kalkulyator/smeta-avans', label: 'Аванс подрядчику' },
    ],
  },
  {
    id: 'predpisanie',
    title: 'предписание и строительный контроль',
    links: [
      { kind: 'Форма', href: '/formy/predpisanie', label: 'Предписание и акт устранения' },
      { kind: 'Термин', href: '/glossariy/predpisanie', label: 'Предписание простыми словами' },
      { kind: 'Термин', href: '/glossariy/stroitelnyj-kontrol', label: 'Строительный контроль простыми словами' },
    ],
  },
  {
    id: 'reestr-id',
    title: 'комплект и реестр исполнительной документации',
    links: [
      { kind: 'Форма', href: '/formy/reestr-id', label: 'Реестр ИД: что в него входит' },
      { kind: 'Термин', href: '/glossariy/reestr-id', label: 'Реестр ИД простыми словами' },
      { kind: 'Статья', href: '/blog/kak-vesti-id-onlayn', label: 'Как вести ИД в электронном виде' },
    ],
  },
];

/**
 * Узлы, в которые входит страница, — без неё самой. Страница может быть в двух
 * узлах (например, бланк акта и тема работ), тогда блоков два.
 */
export function docHubsFor(path: string): Array<{ hub: DocHub; links: readonly DocLink[] }> {
  return DOC_HUBS.filter((hub) => hub.links.some((link) => link.href === path)).map((hub) => ({
    hub,
    links: hub.links.filter((link) => link.href !== path),
  }));
}
