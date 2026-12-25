/**
 * Даты последней содержательной правки страниц, у которых своей даты в контенте нет.
 * Идут в <lastmod> раздельных sitemap (src/lib/sitemap.ts).
 *
 * Даты НЕ должны меняться от сборки к сборке: дата «на момент сборки» объявляет
 * изменённым весь сайт при каждом выкате, и Google перестаёт верить lastmod
 * вовсе — в том числе честным датам статей.
 *
 * Начальные значения 01.10.2026 сняты из истории git: дата, когда последняя
 * правка текста страницы (её page.tsx, данные, виджет) попала в main. Дальше
 * ведутся руками:
 *  - поменяли текст, формулу, FAQ страницы — обновите её дату;
 *  - добавили страницу — добавьте строку с датой публикации. Без неё
 *    упадёт тест src/lib/sitemap.test.ts;
 *  - правки вёрстки, шапки и подвала датой не считаются — это не изменение
 *    содержания для поисковика.
 *
 * Статей блога, шаблонов и документов СП здесь нет: их даты — в frontmatter
 * (publishedAt / modifiedAt) и в реестре корпуса.
 */
export const PAGE_UPDATED_AT: Readonly<Record<string, string>> = {
  // Главная и посадочные
  '/': '2026-12-24',
  '/smetchik': '2026-12-11',
  '/pto': '2026-12-24',
  '/prorab': '2026-12-11',
  '/pricing': '2026-12-24',
  '/solutions/general-contractor': '2026-12-24',
  '/solutions/customer': '2026-12-24',
  '/solutions/technical-supervisor': '2026-12-11',
  '/solutions/designer': '2026-12-11',
  '/company/about': '2026-12-24',
  '/company/contact': '2026-12-24',
  // Страницы авторов — дата публикации страницы или правки сведений об авторе
  '/avtor/vyacheslav-butrimov': '2026-12-24',
  '/legal/privacy': '2026-08-21',
  '/legal/terms': '2026-08-21',
  '/legal/oferta': '2026-08-21',
  // Хабы разделов — своя дата; в sitemap берётся позднейшая из неё и дат дочерних страниц
  '/blog': '2026-08-23',
  '/shablony': '2026-08-23',
  '/normativ': '2026-12-14',
  '/kalkulyator': '2026-08-23',
  '/formy': '2026-12-14',
  '/glossariy': '2026-12-14',
  '/isup': '2026-12-24',
  // Калькуляторы — файл данных и виджет
  '/kalkulyator/smeta-avans': '2026-12-11',
  '/kalkulyator/ks2-ndsfree': '2026-12-11',
  '/kalkulyator/rabochie-dni': '2026-08-17',
  '/kalkulyator/neustoyka-podryad': '2026-08-17',
  '/kalkulyator/prosrochka-sdachi': '2026-08-17',
  '/kalkulyator/garantiynoe-uderzhanie': '2026-12-14',
  '/kalkulyator/trudozatraty': '2026-08-17',
  '/kalkulyator/zimnee-udorozhanie': '2026-08-17',
  '/kalkulyator/obem-betona': '2026-08-17',
  '/kalkulyator/armatura': '2026-08-17',
  '/kalkulyator/kirpich-na-stenu': '2026-08-17',
  '/kalkulyator/rashod-shtukaturki': '2026-08-17',
  '/kalkulyator/plitka': '2026-08-17',
  '/kalkulyator/laminat': '2026-08-17',
  '/kalkulyator/oboi': '2026-08-17',
  '/kalkulyator/kraska': '2026-08-17',
  '/kalkulyator/kotlovan': '2026-08-17',
  '/kalkulyator/krovlya': '2026-08-17',
  '/kalkulyator/snegovaya-nagruzka': '2026-08-17',
  '/kalkulyator/vetrovaya-nagruzka': '2026-08-17',
  '/kalkulyator/pandus': '2026-08-17',
  '/kalkulyator/lestnitsa': '2026-08-17',
  // Формы ИД — 14.12.2026 восемь форм из прототипа переписаны по текстам норм
  '/formy/aosr': '2026-12-14',
  '/formy/aook': '2026-12-14',
  '/formy/ozhr': '2026-12-14',
  '/formy/ispolnitelnaya-shema': '2026-12-14',
  '/formy/protokol-prochnosti': '2026-12-14',
  '/formy/zhurnal-betonnyh-rabot': '2026-12-14',
  '/formy/predpisanie': '2026-12-14',
  '/formy/reestr-id': '2026-12-14',
  // 14.12.2026 — семь новых форм, нормы сверены по первоисточникам
  '/formy/aousito': '2026-12-14',
  '/formy/aogroks': '2026-12-14',
  '/formy/akt-razbivki-osej': '2026-12-14',
  '/formy/zhvk': '2026-12-14',
  '/formy/ks-2': '2026-12-14',
  '/formy/ks-3': '2026-12-14',
  '/formy/ks-6a': '2026-12-14',
  // Глоссарий
  '/glossariy/aosr': '2026-12-14',
  '/glossariy/aook': '2026-12-11',
  '/glossariy/zahvatka': '2026-08-17',
  '/glossariy/ispolnitelnaya-shema': '2026-12-11',
  '/glossariy/ozhr': '2026-12-11',
  '/glossariy/predpisanie': '2026-08-17',
  '/glossariy/protokol-prochnosti': '2026-12-11',
  '/glossariy/reestr-id': '2026-08-17',
  '/glossariy/skrytye-raboty': '2026-12-11',
  '/glossariy/stroitelnyj-kontrol': '2026-12-14',
  // 11.12.2026 — 25 новых терминов, нормы сверены по первоисточникам
  '/glossariy/ispolnitelnaya-dokumentaciya': '2026-12-11',
  '/glossariy/proektnaya-dokumentaciya': '2026-12-11',
  '/glossariy/rabochaya-dokumentaciya': '2026-12-11',
  '/glossariy/pos': '2026-12-11',
  '/glossariy/ppr': '2026-12-11',
  '/glossariy/gpr': '2026-12-11',
  '/glossariy/rns': '2026-12-11',
  '/glossariy/aogroks': '2026-12-11',
  '/glossariy/akt-razbivki-osej': '2026-12-11',
  '/glossariy/aousito': '2026-12-11',
  '/glossariy/zhvk': '2026-12-11',
  '/glossariy/specialnyj-zhurnal': '2026-12-11',
  '/glossariy/vhodnoj-kontrol': '2026-12-14',
  '/glossariy/operacionnyj-kontrol': '2026-12-11',
  '/glossariy/gsn': '2026-12-11',
  '/glossariy/zos': '2026-12-11',
  '/glossariy/ks-2': '2026-12-11',
  '/glossariy/ks-3': '2026-12-11',
  '/glossariy/ks-6a': '2026-12-11',
  '/glossariy/ks-11': '2026-12-11',
  '/glossariy/tehnicheskij-zakazchik': '2026-12-11',
  '/glossariy/gip': '2026-12-11',
  '/glossariy/nrs': '2026-12-11',
  '/glossariy/sro': '2026-12-11',
  '/glossariy/avtorskij-nadzor': '2026-12-11',
  // 14.12.2026 — ещё 25 терминов: участники, договор и деньги, организация работ, ввод
  '/glossariy/zastrojshchik': '2026-12-14',
  '/glossariy/lico-osushchestvlyayushchee-stroitelstvo': '2026-12-14',
  '/glossariy/generalnyj-podryadchik': '2026-12-14',
  '/glossariy/subpodryadchik': '2026-12-14',
  '/glossariy/obekt-kapitalnogo-stroitelstva': '2026-12-14',
  '/glossariy/linejnyj-obekt': '2026-12-14',
  '/glossariy/rekonstrukciya': '2026-12-14',
  '/glossariy/kapitalnyj-remont': '2026-12-14',
  '/glossariy/dogovor-stroitelnogo-podryada': '2026-12-14',
  '/glossariy/garantijnyj-srok': '2026-12-14',
  '/glossariy/garantijnoe-uderzhanie': '2026-12-14',
  '/glossariy/neustojka': '2026-12-14',
  '/glossariy/vedomost-obemov-rabot': '2026-12-14',
  '/glossariy/lokalnaya-smeta': '2026-12-14',
  '/glossariy/svodnyj-smetnyj-raschet': '2026-12-14',
  '/glossariy/nmck': '2026-12-14',
  '/glossariy/strojgenplan': '2026-12-14',
  '/glossariy/tehnologicheskaya-karta': '2026-12-14',
  '/glossariy/naryad-dopusk': '2026-12-14',
  '/glossariy/priemochnyj-kontrol': '2026-12-14',
  '/glossariy/laboratornyj-kontrol': '2026-12-14',
  '/glossariy/geodezicheskaya-razbivochnaya-osnova': '2026-12-14',
  '/glossariy/razreshenie-na-vvod': '2026-12-14',
  '/glossariy/ekspertiza-proektnoj-dokumentacii': '2026-12-14',
  '/glossariy/tim': '2026-12-14',
  // Схемы ИСУП — 11.12.2026 переписаны по настоящим XSD; ks2, ks3 и geo удалены
  '/isup/aosr': '2026-12-11',
  '/isup/aook': '2026-12-11',
  '/isup/aogroks': '2026-12-11',
  '/isup/aousito': '2026-12-11',
  '/isup/ozhr': '2026-12-11',
  '/isup/zhvk': '2026-12-11',
  // Разборы пунктов СП — 11.12.2026 перенесены на пункты, сверенные с корпусом;
  // старые адреса ведут сюда редиректами из next.config.mjs
  '/normativ/sp-48-13330-2019/p-8-3-1': '2026-12-11',
  '/normativ/sp-48-13330-2019/p-9-26': '2026-12-11',
  '/normativ/sp-48-13330-2019/p-9-17': '2026-12-11',
  '/normativ/sp-45-13330-2017/p-11-13': '2026-12-11',
  '/normativ/sp-126-13330-2017/p-4-14': '2026-12-14',
  '/normativ/sp-435-1325800-2018/p-14-5-8': '2026-12-11',
  '/normativ/sp-435-1325800-2018/p-10-13': '2026-12-11',
};
