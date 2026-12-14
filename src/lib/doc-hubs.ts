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
      { kind: 'Статья', href: '/blog/skachat-shablon-aosr', label: 'Как заполнить АОСР по шагам' },
      { kind: 'Статья', href: '/blog/akt-skrytyh-rabot-oshibki', label: 'Из-за чего возвращают АОСР' },
      { kind: 'Термин', href: '/glossariy/aosr', label: 'АОСР простыми словами' },
      { kind: 'Термин', href: '/glossariy/skrytye-raboty', label: 'Какие работы считаются скрытыми' },
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-8-3-1', label: 'СП 48.13330.2019, п. 8.3.1' },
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
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-9-26', label: 'СП 48.13330.2019, п. 9.26' },
      { kind: 'Схема XML', href: '/isup/aook', label: 'XSD-схема АООК' },
    ],
  },
  {
    id: 'ozhr',
    title: 'общий журнал работ',
    links: [
      { kind: 'Форма', href: '/formy/ozhr', label: 'Общий журнал работ: кто ведёт и что вносит' },
      { kind: 'Бланк', href: '/shablony/ozr', label: 'Бланк общего журнала работ' },
      { kind: 'Статья', href: '/blog/zhurnal-obshchih-rabot-vedenie', label: 'Правила ведения общего журнала работ' },
      { kind: 'Статья', href: '/blog/ozr-s-telefona', label: 'Как вести журнал с телефона' },
      { kind: 'Термин', href: '/glossariy/specialnyj-zhurnal', label: 'Специальный журнал работ' },
      { kind: 'Термин', href: '/glossariy/ozhr', label: 'ОЖР простыми словами' },
      { kind: 'Норматив', href: '/normativ/sp-48-13330-2019/p-9-17', label: 'СП 48.13330.2019, п. 9.17' },
      { kind: 'Схема XML', href: '/isup/ozhr', label: 'XSD-схема общего журнала работ' },
    ],
  },
  {
    id: 'zhvk',
    title: 'журнал входного контроля',
    links: [
      { kind: 'Форма', href: '/formy/zhvk', label: 'Журнал входного контроля: кто ведёт и что вносит' },
      { kind: 'Бланк', href: '/shablony/zhurnal-vhodnogo-kontrolya', label: 'Бланк журнала входного контроля' },
      { kind: 'Термин', href: '/glossariy/zhvk', label: 'ЖВК простыми словами' },
      { kind: 'Термин', href: '/glossariy/vhodnoj-kontrol', label: 'Входной контроль простыми словами' },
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
      { kind: 'Норматив', href: '/normativ/sp-435-1325800-2018/p-14-5-8', label: 'СП 435.1325800.2018, п. 14.5.8' },
      { kind: 'Норматив', href: '/normativ/sp-435-1325800-2018/p-10-13', label: 'СП 435.1325800.2018, п. 10.13' },
      { kind: 'Калькулятор', href: '/kalkulyator/obem-betona', label: 'Объём бетона' },
    ],
  },
  {
    id: 'geodeziya',
    title: 'геодезическую разбивку и исполнительные схемы',
    links: [
      { kind: 'Форма', href: '/formy/ispolnitelnaya-shema', label: 'Исполнительная схема: кто подписывает' },
      { kind: 'Форма', href: '/formy/aogroks', label: 'АОГРОКС: кто подписывает и когда оформляется' },
      { kind: 'Форма', href: '/formy/akt-razbivki-osej', label: 'Акт разбивки осей: кто подписывает' },
      { kind: 'Термин', href: '/glossariy/ispolnitelnaya-shema', label: 'Исполнительная схема простыми словами' },
      { kind: 'Бланк', href: '/shablony/aogroks', label: 'Бланк акта геодезической разбивочной основы' },
      { kind: 'Бланк', href: '/shablony/aroks', label: 'Бланк акта разбивки осей' },
      { kind: 'Термин', href: '/glossariy/aogroks', label: 'АОГРОКС простыми словами' },
      { kind: 'Термин', href: '/glossariy/geodezicheskaya-razbivochnaya-osnova', label: 'Геодезическая разбивочная основа' },
      { kind: 'Термин', href: '/glossariy/akt-razbivki-osej', label: 'Акт разбивки осей простыми словами' },
      { kind: 'Норматив', href: '/normativ/sp-126-13330-2017/p-4-14', label: 'СП 126.13330.2017, п. 4.14' },
      { kind: 'Схема XML', href: '/isup/aogroks', label: 'XSD-схема акта геодезической разбивочной основы' },
    ],
  },
  {
    id: 'kotlovan',
    title: 'котлован и основание',
    links: [
      { kind: 'Бланк', href: '/shablony/akt-osmotra-kotlovanov', label: 'Бланк акта осмотра котлована' },
      { kind: 'Норматив', href: '/normativ/sp-45-13330-2017/p-11-13', label: 'СП 45.13330.2017, п. 11.13' },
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
    id: 'ks2',
    title: 'акт КС-2',
    links: [
      { kind: 'Форма', href: '/formy/ks-2', label: 'КС-2: кто подписывает и что прикладывать' },
      { kind: 'Бланк', href: '/shablony/ks2', label: 'Бланк КС-2' },
      { kind: 'Статья', href: '/blog/kak-zapolnit-ks2', label: 'Как заполнить КС-2 по графам' },
      { kind: 'Термин', href: '/glossariy/ks-2', label: 'КС-2 простыми словами' },
      { kind: 'Калькулятор', href: '/kalkulyator/ks2-ndsfree', label: 'КС-2 с НДС и без НДС' },
      { kind: 'Калькулятор', href: '/kalkulyator/garantiynoe-uderzhanie', label: 'Гарантийное удержание' },
    ],
  },
  {
    id: 'ks3',
    title: 'справку КС-3',
    links: [
      { kind: 'Форма', href: '/formy/ks-3', label: 'КС-3: кто подписывает и когда оформляется' },
      { kind: 'Бланк', href: '/shablony/ks3', label: 'Бланк КС-3' },
      { kind: 'Статья', href: '/blog/spravka-ks3-obrazets', label: 'Как заполнить КС-3 и отразить НДС' },
      { kind: 'Термин', href: '/glossariy/ks-3', label: 'КС-3 простыми словами' },
      { kind: 'Калькулятор', href: '/kalkulyator/smeta-avans', label: 'Аванс подрядчику' },
    ],
  },
  {
    id: 'ks6a',
    title: 'журнал КС-6а',
    links: [
      { kind: 'Форма', href: '/formy/ks-6a', label: 'КС-6а: кто ведёт и кто проверяет' },
      { kind: 'Бланк', href: '/shablony/ks6a', label: 'Бланк КС-6а' },
      { kind: 'Статья', href: '/blog/zhurnal-ks6a-polya', label: 'Как заполнять КС-6а и обязателен ли он' },
      { kind: 'Термин', href: '/glossariy/ks-6a', label: 'КС-6а простыми словами' },
    ],
  },
  {
    id: 'predpisanie',
    title: 'строительный контроль и предписания',
    links: [
      { kind: 'Форма', href: '/formy/predpisanie', label: 'Предписание и акт устранения' },
      { kind: 'Термин', href: '/glossariy/predpisanie', label: 'Предписание простыми словами' },
      { kind: 'Термин', href: '/glossariy/stroitelnyj-kontrol', label: 'Строительный контроль простыми словами' },
      { kind: 'Термин', href: '/glossariy/operacionnyj-kontrol', label: 'Операционный контроль простыми словами' },
      { kind: 'Термин', href: '/glossariy/priemochnyj-kontrol', label: 'Приёмочный контроль' },
      { kind: 'Термин', href: '/glossariy/laboratornyj-kontrol', label: 'Лабораторный контроль' },
    ],
  },
  {
    id: 'reestr-id',
    title: 'комплект и реестр исполнительной документации',
    links: [
      { kind: 'Форма', href: '/formy/reestr-id', label: 'Реестр ИД: что в него входит' },
      { kind: 'Термин', href: '/glossariy/reestr-id', label: 'Реестр ИД простыми словами' },
      { kind: 'Статья', href: '/blog/sostav-id-prikaz-344pr', label: 'Состав ИД по приказу 344/пр' },
      { kind: 'Статья', href: '/blog/kak-vesti-id-onlayn', label: 'Как вести ИД в электронном виде' },
      { kind: 'Термин', href: '/glossariy/ispolnitelnaya-dokumentaciya', label: 'Исполнительная документация простыми словами' },
    ],
  },
  {
    id: 'aousito',
    title: 'акт освидетельствования участков сетей',
    links: [
      { kind: 'Форма', href: '/formy/aousito', label: 'АОУСИТО: кто подписывает и что прикладывать' },
      { kind: 'Термин', href: '/glossariy/aousito', label: 'АОУСИТО простыми словами' },
      { kind: 'Схема XML', href: '/isup/aousito', label: 'XSD-схема АОУСИТО' },
    ],
  },
  {
    id: 'podpis',
    title: 'электронную подпись в исполнительной документации',
    links: [
      { kind: 'Статья', href: '/blog/ecp-dlya-ispolnitelnoy-dokumentacii', label: 'Какая подпись нужна для ИД' },
      { kind: 'Статья', href: '/blog/mchd-v-stroitelstve', label: 'МЧД: когда нужна доверенность' },
    ],
  },
  {
    id: 'proekt',
    title: 'проект и организацию работ',
    links: [
      { kind: 'Термин', href: '/glossariy/proektnaya-dokumentaciya', label: 'Проектная документация' },
      { kind: 'Термин', href: '/glossariy/rabochaya-dokumentaciya', label: 'Рабочая документация' },
      { kind: 'Термин', href: '/glossariy/pos', label: 'Проект организации строительства' },
      { kind: 'Термин', href: '/glossariy/ppr', label: 'Проект производства работ' },
      { kind: 'Термин', href: '/glossariy/gpr', label: 'График производства работ' },
      { kind: 'Термин', href: '/glossariy/gip', label: 'Главный инженер проекта' },
      { kind: 'Термин', href: '/glossariy/avtorskij-nadzor', label: 'Авторский надзор' },
      { kind: 'Термин', href: '/glossariy/strojgenplan', label: 'Строительный генеральный план' },
      { kind: 'Термин', href: '/glossariy/tehnologicheskaya-karta', label: 'Технологическая карта' },
      { kind: 'Термин', href: '/glossariy/naryad-dopusk', label: 'Наряд-допуск' },
      { kind: 'Термин', href: '/glossariy/tim', label: 'Информационное моделирование (ТИМ)' },
    ],
  },
  {
    id: 'uchastniki',
    title: 'участников строительства и допуски',
    links: [
      { kind: 'Термин', href: '/glossariy/zastrojshchik', label: 'Застройщик' },
      { kind: 'Термин', href: '/glossariy/tehnicheskij-zakazchik', label: 'Технический заказчик' },
      { kind: 'Термин', href: '/glossariy/lico-osushchestvlyayushchee-stroitelstvo', label: 'Лицо, осуществляющее строительство' },
      { kind: 'Термин', href: '/glossariy/generalnyj-podryadchik', label: 'Генеральный подрядчик' },
      { kind: 'Термин', href: '/glossariy/subpodryadchik', label: 'Субподрядчик' },
      { kind: 'Термин', href: '/glossariy/nrs', label: 'Национальный реестр специалистов' },
      { kind: 'Термин', href: '/glossariy/sro', label: 'Саморегулируемая организация' },
    ],
  },
  {
    id: 'vvod',
    title: 'разрешение, надзор и ввод объекта',
    links: [
      { kind: 'Термин', href: '/glossariy/rns', label: 'Разрешение на строительство' },
      { kind: 'Термин', href: '/glossariy/gsn', label: 'Государственный строительный надзор' },
      { kind: 'Термин', href: '/glossariy/zos', label: 'Заключение о соответствии' },
      { kind: 'Термин', href: '/glossariy/ks-11', label: 'Акт приёмки КС-11' },
      { kind: 'Термин', href: '/glossariy/razreshenie-na-vvod', label: 'Разрешение на ввод в эксплуатацию' },
      { kind: 'Термин', href: '/glossariy/ekspertiza-proektnoj-dokumentacii', label: 'Экспертиза проектной документации' },
    ],
  },
  {
    id: 'obekt',
    title: 'объект и виды работ на нём',
    links: [
      { kind: 'Термин', href: '/glossariy/obekt-kapitalnogo-stroitelstva', label: 'Объект капитального строительства' },
      { kind: 'Термин', href: '/glossariy/linejnyj-obekt', label: 'Линейный объект' },
      { kind: 'Термин', href: '/glossariy/rekonstrukciya', label: 'Реконструкция' },
      { kind: 'Термин', href: '/glossariy/kapitalnyj-remont', label: 'Капитальный ремонт' },
    ],
  },
  {
    id: 'dogovor',
    title: 'договор подряда, гарантию и неустойку',
    links: [
      { kind: 'Термин', href: '/glossariy/dogovor-stroitelnogo-podryada', label: 'Договор строительного подряда' },
      { kind: 'Термин', href: '/glossariy/garantijnyj-srok', label: 'Гарантийный срок' },
      { kind: 'Термин', href: '/glossariy/garantijnoe-uderzhanie', label: 'Гарантийное удержание' },
      { kind: 'Термин', href: '/glossariy/neustojka', label: 'Неустойка' },
      { kind: 'Калькулятор', href: '/kalkulyator/garantiynoe-uderzhanie', label: 'Гарантийное удержание' },
      { kind: 'Калькулятор', href: '/kalkulyator/neustoyka-podryad', label: 'Неустойка по договору подряда' },
      { kind: 'Калькулятор', href: '/kalkulyator/prosrochka-sdachi', label: 'Просрочка сдачи работ' },
    ],
  },
  {
    id: 'smeta',
    title: 'смету и объёмы работ',
    links: [
      { kind: 'Термин', href: '/glossariy/vedomost-obemov-rabot', label: 'Ведомость объёмов работ' },
      { kind: 'Термин', href: '/glossariy/lokalnaya-smeta', label: 'Локальный сметный расчёт' },
      { kind: 'Термин', href: '/glossariy/svodnyj-smetnyj-raschet', label: 'Сводный сметный расчёт' },
      { kind: 'Термин', href: '/glossariy/nmck', label: 'Начальная (максимальная) цена контракта' },
      { kind: 'Статья', href: '/blog/kak-sravnit-smety-excel', label: 'Как сравнить две версии сметы' },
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
