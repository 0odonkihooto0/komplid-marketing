/**
 * XSD-схемы исполнительной документации Минстроя — данные раздела /isup.
 *
 * ИСТОЧНИК ПРАВДЫ — файлы XSD в репозитории приложения (сюда не копируются):
 *   C:\Komplid2copy\stroydocs\src\lib\estimates\minstroy\assets\id-xsd\
 * Карта «вид документа → корневая XSD» — там же, id/validate-id-client.ts.
 *
 * Правила файла (CLAUDE.md §21: читатель открывает настоящую схему рядом):
 *  1. Имя элемента, тип, обязательность, версия, пространство имён — только
 *     выписанные из XSD. У каждой записи в комментарии назван файл-источник.
 *  2. Фрагмент XML — учебный пример: значения вымышлены, а структура взята
 *     из полного документа, который прошёл проверку по настоящей схеме.
 *  3. Сообщения валидатора — дословный вывод lxml (libxml2) на том же примере
 *     с внесённой ошибкой. lxml — движок сервиса проверки приложения
 *     (services/smeta-xml-service/main.py); «кодов ошибок ИСУП» не существует.
 *  4. Чего требует заказчик или ИСУП, из схемы не следует — таких утверждений
 *     здесь нет. Нормативная опора — пункты 4 и 5 Порядка (приложение № 2
 *     к приказу Минстроя от 16.05.2023 № 344/пр).
 *
 * До 11.12.2026 здесь лежали данные прототипа с выдуманными полями (ObjectID,
 * SignerList, «версии» 2.4 и 3.1) и страницы «схем» КС-2, КС-3 и исполнительной
 * съёмки, которых среди XSD исполнительной документации нет. Страницы удалены,
 * их адреса перенаправлены на хаб (next.config.mjs).
 */

import { MINSTROY_XML } from './proof-data';

export interface SchemaField {
  /** Имя элемента или атрибута — буква в букву как в XSD */
  name: string;
  /** Тип по схеме; у безымянных вложенных типов — описание словами */
  type: string;
  /** Обязателен ли по схеме */
  required: boolean;
  note: string;
}

/** Корневая схема многофайлового комплекта (ОЖР, ЖВК). */
export interface SchemaPart {
  file: string;
  root: string;
  note: string;
}

export interface SchemaError {
  /** Вид ошибки по-русски */
  kind: string;
  /** Сообщение lxml дословно, без номера строки */
  message: string;
  cause: string;
  fix: string;
}

export interface SchemaFaq {
  q: string;
  a: string;
}

export interface SchemaLink {
  label: string;
  href: string;
}

export interface XmlLine {
  text: string;
  /** note — комментарий о пропущенном блоке, tag — служебная строка, val — строка со значением */
  tone: 'note' | 'tag' | 'val';
}

export interface XsdSchema {
  slug: string;
  /** Принятое сокращение документа */
  code: string;
  group: string;
  /** Корневая XSD относительно каталога комплекта схем */
  xsdFile: string;
  rootElement: string;
  namespace: string;
  /** Атрибут version у xs:schema; null — в файле не указан */
  schemaVersion: string | null;
  short: string;
  name: string;
  h1: string;
  /** Заголовок для поиска — не длиннее 50 знаков (layout добавит « | Комплид») */
  metaTitle: string;
  /** Описание для поиска — не длиннее 155 знаков */
  metaDescription: string;
  /** Короткое пояснение для карточки */
  teaser: string;
  /** Что это простыми словами — прямой ответ, для AEO */
  plain: string;
  /** Состав комплекта, если документ — не один файл */
  parts?: readonly SchemaPart[];
  fields: readonly SchemaField[];
  /** К какому файлу относится фрагмент и что в нём сокращено */
  xmlNote: string;
  xml: readonly XmlLine[];
  errors: readonly SchemaError[];
  faq: readonly SchemaFaq[];
  related: readonly SchemaLink[];
}

export interface FlowStep {
  n: string;
  title: string;
  text: string;
}

/**
 * Сколько видов исполнительной документации «Комплид» выгружает в XML по схемам
 * Минстроя — 38. Само число и слагаемые лежат в MINSTROY_XML (src/lib/proof-data.ts —
 * единая точка цифр сайта, CLAUDE.md §21); здесь — имя для раздела /isup, чтобы
 * одна и та же цифра не жила в двух файлах. Состав сверен с кодом приложения 11.12.2026:
 *  - id/validate-id-client.ts, карта DOC_TYPE_ID_XSD: 5 актов освидетельствования
 *    (aosr, aok, aou, agro, axes) + 15 актов испытаний и приёмки (test-acts/*)
 *    + 7 видов иной ИД (notices/*, deviations-list, vent-passport) + ozr и jvk;
 *  - id/journals/registry.ts: 9 специальных журналов.
 * Итого 5 + 15 + 7 + 11 = 38. Число меняется только вместе с этими файлами.
 */
export const MINSTROY_XML_KINDS: number = MINSTROY_XML.total;

/** Из чего складывается MINSTROY_XML_KINDS — сумму сверяет тест. */
export const MINSTROY_XML_KIND_GROUPS: readonly { label: string; count: number }[] = [
  { label: 'акты освидетельствования', count: MINSTROY_XML.inspectionActs },
  { label: 'акты испытаний и приёмки', count: MINSTROY_XML.testActs },
  { label: 'иная исполнительная документация', count: MINSTROY_XML.otherDocs },
  { label: 'журналы', count: MINSTROY_XML.journals },
];

/** Официальная публикация приказа Минстроя от 16.05.2023 № 344/пр. */
export const ORDER_344_URL = 'http://publication.pravo.gov.ru/document/0001202306010019';

/** Группы схем. */
export const SCHEMA_GROUPS: readonly string[] = ['Все группы', 'Акты', 'Журналы'];

/** Порядок подготовки XML, если делаете это впервые. */
export const ISUP_FLOW: readonly FlowStep[] = [
  {
    n: '01',
    title: 'Уточнить требования',
    text: 'Какие документы и в каком виде принимает заказчик — до начала работ, а не перед сдачей. Из схемы это не следует.',
  },
  {
    n: '02',
    title: 'Собрать идентификаторы',
    text: 'Объект, участники и представители задаются в XML идентификаторами формата GUID. Откуда их брать — уточните у оператора системы.',
  },
  {
    n: '03',
    title: 'Сформировать XML',
    text: 'Акт — один файл. Общий журнал работ и журнал входного контроля — комплекты из нескольких связанных файлов.',
  },
  {
    n: '04',
    title: 'Проверить по схеме',
    text: 'До подачи. Проверка находит нарушенный порядок элементов, пропущенные обязательные блоки и неверный формат значений.',
  },
  {
    n: '05',
    title: 'Подать самостоятельно',
    text: '«Комплид» файл никуда не отправляет. Сохраните у себя то, что подали.',
  },
];

/** Вопросы хаба. Каждый ответ сверен со схемами, кодом приложения или приказом № 344/пр. */
export const ISUP_HUB_FAQ: readonly { question: string; answer: string }[] = [
  {
    question: 'Что такое XSD-схема исполнительной документации?',
    answer:
      'XSD-схема — файл, который описывает XML-документ: какие в нём элементы, в каком порядке они идут, какие обязательны и какого типа значения допустимы. По пункту 4 Порядка ведения исполнительной документации (приложение № 2 к приказу Минстроя от 16.05.2023 № 344/пр) исполнительная документация в форме электронных документов формируется и представляется в виде файлов формата XML, а XML-схемы размещаются на официальном сайте Минстроя. Если схемы для документа там нет, пункт 5 допускает другие форматы — doc, docx, odt и pdf.',
  },
  {
    question: 'Что такое ИСУП?',
    answer:
      'ИСУП — информационная система управления проектами: в ней заказчик ведёт документы по объекту строительства, в том числе исполнительную документацию в электронном виде. Какие документы и в каком порядке принимает конкретная система, определяет её оператор — из XSD-схем это не следует, поэтому требования уточняйте у своего заказчика.',
  },
  {
    question: 'Передаёт ли «Комплид» документы в ИСУП напрямую?',
    answer:
      'Нет. «Комплид» формирует XML по XSD-схемам Минстроя и отдаёт вам файл или комплект файлов — подаёте вы сами. Прямой машинной передачи в ИСУП у нас нет, и сроков её появления мы не обещаем.',
  },
  {
    question: 'Для каких документов «Комплид» формирует XML?',
    answer: `Для ${MINSTROY_XML_KINDS} видов исполнительной документации: ${MINSTROY_XML.inspectionActs} актов освидетельствования (АОСР, АООК, АОУСИТО, АОГРОКС и акт разбивки осей), ${MINSTROY_XML.testActs} актов испытаний и приёмки, ${MINSTROY_XML.otherDocs} видов иной исполнительной документации и ${MINSTROY_XML.journals} журналов — общий журнал работ, журнал входного контроля и ${MINSTROY_XML.journals - 2} специальных. Выгрузка XML доступна на платных тарифах. На этой странице разобраны шесть схем из этого набора.`,
  },
  {
    question: 'Проверяет ли «Комплид» XML по схеме перед выгрузкой?',
    answer:
      'Да. Файл проверяется по XSD-схеме, ошибки показываются списком с номером строки. Выгрузку проверка не запрещает: файл с замечаниями можно скачать, а подавать ли его — решаете вы.',
  },
  {
    question: 'Подписывает ли «Комплид» XML электронной подписью?',
    answer:
      'Нет. «Комплид» формирует XML и проверяет его структуру по схеме. Усиленную электронную подпись, которой по пункту 4 того же Порядка подписывается электронная исполнительная документация, «Комплид» не ставит — подписание выполняется вне системы.',
  },
  {
    question: 'Есть ли XSD-схемы для КС-2, КС-3 и исполнительной схемы?',
    answer:
      'В комплекте схем исполнительной документации, по которому «Комплид» формирует XML, таких схем нет. Акт КС-2 и справка КС-3 в состав исполнительной документации по приказу № 344/пр не входят. Исполнительная схема отдельным XML-документом не описана: в актах на неё ссылаются реквизитами — наименование, номер, дата и идентификатор документа (элементы asBuiltSchema и asBuiltSchemasListItem).',
  },
  {
    question: 'Почему проверка сообщает о порядке элементов?',
    answer:
      'Элементы в схемах заданы последовательностью, порядок строгий. Необязательный блок можно не передавать вовсе, но переставить его нельзя. И наоборот: если блок-список передан, в нём должен быть хотя бы один элемент — в разобранных схемах пустой список проверку не проходит.',
  },
];

/** Строки фрагмента: комментарий, служебный тег или строка со значением. */
function xmlLines(text: string): readonly XmlLine[] {
  return text
    .trim()
    .split('\n')
    .map((line): XmlLine => {
      if (line.trim().startsWith('<!--')) return { text: line, tone: 'note' };
      return { text: line, tone: />[^<]+</.test(line) ? 'val' : 'tag' };
    });
}

/** Общие для трёх актов строки таблицы — baseDocument и подписываемая часть. */
function actHead(root: string): SchemaField[] {
  return [
    {
      name: `${root}/@schemaVersion`,
      type: 'fixed="draft.1"',
      required: true,
      note: 'Атрибут корневого элемента с единственным допустимым значением draft.1. С версией файла схемы не совпадает',
    },
    {
      name: 'uuid',
      type: 'bt:GUID',
      required: true,
      note: 'UUID документа. По пояснению в схеме заполняется информационной системой',
    },
    {
      name: 'permanentObjectUUID',
      type: 'bt:GUID',
      required: true,
      note: 'UUID объекта капитального строительства',
    },
    {
      name: 'edition',
      type: 'xs:positiveInteger',
      required: true,
      note: 'Редакция документа — целое число от 1',
    },
    {
      name: 'actInfo/@id',
      type: 'fixed="actInfo"',
      required: true,
      note: 'Подписываемая часть акта. Атрибут id обязателен и всегда равен actInfo',
    },
  ];
}

/** Хвост акта: подписи и служебные атрибуты — одинаковы в трёх схемах. */
const ACT_TAIL: readonly SchemaField[] = [
  {
    name: 'signatures',
    type: 'ct:commonActSignaturesGroup',
    required: false,
    note: 'Электронные подписи представителей. По схеме блок необязателен',
  },
  {
    name: 'actsServiceAttributes',
    type: 'ct:docServiceAttributes',
    required: true,
    note: 'Служебные атрибуты: статус из перечисления (docStatus или docPackageStatus) и идентификатор отправителя senderId',
  },
];

/** Сообщение о дате — одно на все схемы, меняется только имя элемента. */
const DATE_FIX =
  'Привести дату к виду ГГГГ-ММ-ДД. Проверить все даты файла, а не только ту, на которую указал валидатор: он останавливается не на каждой.';

export const XSD_SCHEMAS: readonly XsdSchema[] = [
  // Источник: aosr/idActs/AOSR.xsd, aosr/types/BaseDocument.xsd, aosr/types/CommonTypes.xsd
  {
    slug: 'aosr',
    code: 'АОСР',
    group: 'Акты',
    xsdFile: 'idActs/AOSR.xsd',
    rootElement: 'aosr',
    namespace: 'http://idActs/AOSR.xsd',
    schemaVersion: '1.0.0',
    short: 'Акт скрытых работ',
    name: 'Акт освидетельствования скрытых работ',
    h1: 'XSD-схема акта освидетельствования скрытых работ (АОСР)',
    metaTitle: 'XSD-схема АОСР: элементы и ошибки проверки',
    metaDescription:
      'XSD-схема АОСР (AOSR.xsd): корневой элемент aosr, обязательные элементы акта скрытых работ, пример XML и сообщения валидатора при проверке по схеме.',
    teaser:
      'Корневой элемент aosr, подписываемая часть actInfo. Каждая работа ссылается на запись общего журнала, каждый материал — на запись журнала входного контроля.',
    plain:
      'Схема AOSR.xsd описывает акт освидетельствования скрытых работ как XML-документ с корневым элементом aosr. Внутри — идентификаторы документа и объекта, подписываемая часть actInfo (объект, стороны, представители, работы, проектная документация, материалы, даты работ, разрешённые последующие работы), необязательный блок подписей signatures и служебные атрибуты actsServiceAttributes. Порядок элементов строгий: схема задаёт их последовательностью.',
    fields: [
      ...actHead('aosr'),
      {
        name: 'permanentObjectInfo',
        type: 'ct:permanentObjectInfo',
        required: true,
        note: 'Объект: наименование permanentObjectName, адрес (почтовый или строительный) и идентификатор permanentObjectId',
      },
      {
        name: 'developer | technicalCustomer | operatingPerson | regionalOperator',
        type: 'один из вариантов',
        required: true,
        note: 'Застройщик, технический заказчик, лицо, ответственное за эксплуатацию, или региональный оператор — ровно один из четырёх',
      },
      {
        name: 'buildingContractor',
        type: 'ct:organizationWithOptionalSroAndId',
        required: true,
        note: 'Лицо, осуществляющее строительство. Блок sro по пояснению в схеме не заполняется, только когда членство в СРО не требуется',
      },
      {
        name: 'projectDocumentationContractor',
        type: 'ct:organizationWithOptionalSroAndId',
        required: true,
        note: 'Лицо, осуществляющее подготовку проектной документации',
      },
      {
        name: 'documentInfo',
        type: 'ct:actRequisites',
        required: true,
        note: 'Реквизиты акта: name, docId, номер (number или составной structureElementNumber), дата составления date, редакция edition',
      },
      {
        name: 'developerRepresentative | technicalCustomerRepresentative | operatingPersonRepresentative | regionalOperatorRepresentative',
        type: 'ct:actsRepresentativeWithOptionalOrganization',
        required: false,
        note: 'Представитель по вопросам строительного контроля. По пояснению в схеме заполняется при строительстве по договору строительного подряда',
      },
      {
        name: 'buildingContractorRepresentative',
        type: 'ct:actsRepresentativeWithIdAndOrder',
        required: true,
        note: 'Представитель лица, осуществляющего строительство: фамилия, имя, должность, personId и распорядительный документ administrativeDocument',
      },
      {
        name: 'constructionManagementRepresentative',
        type: 'ct:actsRepresentativeWithIdAndOrderAndIDNR',
        required: true,
        note: 'Специалист по организации строительства. Номер в национальном реестре специалистов specialistIdNumber — необязательный элемент',
      },
      {
        name: 'projDocContractRepresentative',
        type: 'ct:actsRepresentativeWithOptionalOrganization',
        required: false,
        note: 'Представитель проектировщика. По пояснению в схеме заполняется, когда осуществляется авторский надзор',
      },
      {
        name: 'workExecutor',
        type: 'ct:shortIndividualEntrepreneurOrLegalEntityAndId',
        required: true,
        note: 'Лицо, выполнившее работы: наименование юрлица legalEntity или ФИО предпринимателя и participantId',
      },
      {
        name: 'worksList/worksListItem',
        type: 'вложенный список, от 1',
        required: true,
        note: 'По каждой работе: workJournalRecords (не меньше одной записи общего журнала), workDescription с наименованием workName и местоположение location',
      },
      {
        name: 'workAndProjectDocumentationsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Разделы проектной или рабочей документации (шифр и наименование) и организация, выполнившая раздел',
      },
      {
        name: 'usedMaterialsList/usedMaterialsListItem',
        type: 'ct:material',
        required: false,
        note: 'Материалы. У каждого — name и incomingMaterialControlJournalRecordId: идентификатор записи журнала входного контроля',
      },
      {
        name: 'examinationDocuments',
        type: 'ct:examinationDocuments',
        required: false,
        note: 'Исполнительные схемы и результаты экспертиз, обследований, лабораторных и иных испытаний',
      },
      {
        name: 'worksDate',
        type: 'ct:dateInterval',
        required: true,
        note: 'Даты начала и окончания работ: beginDate и endDate в виде ГГГГ-ММ-ДД',
      },
      {
        name: 'accordantWorkAndProjectDocumentation',
        type: 'ct:accordantWorkAndProjectDocumentation',
        required: true,
        note: 'Требования, которым соответствуют работы: разделы документации и перечень технических регламентов, иных нормативных правовых актов',
      },
      {
        name: 'allowedWorksList/allowedWorksListItem',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Что разрешается выполнять дальше: worksName, structuresName или utilitySystemsSectionsName',
      },
      {
        name: 'attachmentsList/attachmentsListItem',
        type: 'ct:actAttachment',
        required: false,
        note: 'Приложения: исполнительная схема, результат экспертизы или иной документ. Документы о качестве материалов по пояснению в схеме сюда не вносятся',
      },
      ...ACT_TAIL,
    ],
    xmlNote:
      'Пример, значения вымышлены. Общие блоки акта и два списка документации свёрнуты в комментарии; полный документ с ними проходит проверку по AOSR.xsd.',
    xml: xmlLines(`
<cf:aosr schemaVersion="draft.1"
    xmlns:bd="http://types/BaseDocument.xsd"
    xmlns:cf="http://idActs/AOSR.xsd"
    xmlns:ct="http://types/CommonTypes.xsd">
  <bd:uuid>00000000-0000-4000-8000-000000000100</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:actInfo id="actInfo">
    <!-- … permanentObjectInfo, developer, buildingContractor, projectDocumentationContractor, documentInfo, представители -->
    <cf:workExecutor>
      <ct:legalEntity>ООО «Подрядчик-Пример»</ct:legalEntity>
      <ct:participantId>00000000-0000-4000-8000-000000000003</ct:participantId>
    </cf:workExecutor>
    <cf:worksList>
      <cf:worksListItem>
        <cf:workJournalRecords>
          <ct:generalWorkJournalRecordsIdsList>
            <ct:generalWorkJournalRecordsIdsListItem>
              <ct:generalWorkJournalRecordId>00000000-0000-4000-8000-000000000020</ct:generalWorkJournalRecordId>
            </ct:generalWorkJournalRecordsIdsListItem>
          </ct:generalWorkJournalRecordsIdsList>
        </cf:workJournalRecords>
        <cf:workDescription>
          <ct:workName>Армирование плиты перекрытия</ct:workName>
        </cf:workDescription>
        <cf:location>
          <ct:obligatoryAxes>
            <ct:axes>1-4/А-Г</ct:axes>
            <ct:floors>3</ct:floors>
          </ct:obligatoryAxes>
        </cf:location>
      </cf:worksListItem>
    </cf:worksList>
    <!-- … workAndProjectDocumentationsList -->
    <cf:usedMaterialsList>
      <cf:usedMaterialsListItem>
        <ct:name>Арматура А500С ⌀12</ct:name>
        <ct:incomingMaterialControlJournalRecordId>00000000-0000-4000-8000-000000000030</ct:incomingMaterialControlJournalRecordId>
      </cf:usedMaterialsListItem>
    </cf:usedMaterialsList>
    <cf:worksDate>
      <ct:beginDate>2026-08-04</ct:beginDate>
      <ct:endDate>2026-08-10</ct:endDate>
    </cf:worksDate>
    <!-- … accordantWorkAndProjectDocumentation -->
    <cf:allowedWorksList>
      <cf:allowedWorksListItem>
        <cf:worksName>Бетонирование плиты перекрытия</cf:worksName>
      </cf:allowedWorksListItem>
    </cf:allowedWorksList>
  </cf:actInfo>
  <cf:actsServiceAttributes>
    <ct:status>
      <ct:docStatus>Created</ct:docStatus>
    </ct:status>
    <ct:senderId>00000000-0000-4000-8000-000000000009</ct:senderId>
  </cf:actsServiceAttributes>
</cf:aosr>
`),
    errors: [
      {
        kind: 'Нарушен порядок элементов',
        message:
          "Element '{http://idActs/AOSR.xsd}usedMaterialsList': This element is not expected. Expected is ( {http://idActs/AOSR.xsd}accordantWorkAndProjectDocumentation ).",
        cause:
          'Перечень материалов оказался после дат работ. Внутри actInfo порядок задан схемой: usedMaterialsList, examinationDocuments, worksDate, accordantWorkAndProjectDocumentation, allowedWorksList, attachmentsList.',
        fix: 'Поставить usedMaterialsList перед worksDate. Необязательный блок можно не передавать вовсе, но менять блоки местами нельзя.',
      },
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://idActs/AOSR.xsd}usedMaterialsListItem': Missing child element(s). Expected is ( {http://types/CommonTypes.xsd}incomingMaterialControlJournalRecordId ).",
        cause:
          'Материал назван, но не связан с журналом входного контроля. По схеме у каждого материала обязателен идентификатор записи этого журнала.',
        fix: 'Внести материал в журнал входного контроля и указать идентификатор записи. Если материалов в акте нет, блок usedMaterialsList не передаётся совсем: пустой список схема не принимает.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://types/CommonTypes.xsd}endDate': '10.08.2026' is not a valid value of the atomic type 'xs:date'.",
        cause:
          'Дата записана как в печатной форме. Тип xs:date принимает только вид ГГГГ-ММ-ДД.',
        fix: DATE_FIX,
      },
      {
        kind: 'Не то значение фиксированного атрибута',
        message:
          "Element '{http://idActs/AOSR.xsd}aosr', attribute 'schemaVersion': The value '1.0.0' does not match the fixed value constraint 'draft.1'.",
        cause:
          'В атрибут schemaVersion подставили версию файла схемы. Это разные вещи: у файла AOSR.xsd версия 1.0.0, а у атрибута в документе схема допускает одно значение — draft.1.',
        fix: 'Передавать schemaVersion="draft.1" — буквально так, как записано в схеме.',
      },
    ],
    faq: [
      {
        q: 'Один акт — один файл?',
        a: 'Да. Корневой элемент aosr описывает один акт, сложить несколько актов в один файл схема не позволяет. «Комплид» выгружает каждый акт отдельным XML-файлом.',
      },
      {
        q: 'Обязателен ли в АОСР перечень материалов?',
        a: 'По схеме блок usedMaterialsList необязателен. Но если он передан, в нём должен быть хотя бы один материал, а у каждого материала — наименование и идентификатор записи журнала входного контроля.',
      },
      {
        q: 'Какой идентификатор объекта принимает схема?',
        a: 'Элементы permanentObjectUUID и permanentObjectId имеют тип GUID: 32 шестнадцатеричных знака строчными буквами в группах 8-4-4-4-12. Внутренний номер объекта проверку формата не пройдёт. Откуда брать сам идентификатор, схема не определяет — это вопрос к оператору системы, в которую подаётся акт.',
      },
      {
        q: 'Обязательны ли подписи в XML акта?',
        a: 'По схеме блок signatures необязателен: файл без него проходит проверку структуры. Это не отменяет требования пункта 4 Порядка (приложение № 2 к приказу № 344/пр) подписывать электронную исполнительную документацию усиленной электронной подписью.',
      },
      {
        q: 'Что значит schemaVersion="draft.1"?',
        a: 'Это обязательный атрибут корневого элемента с фиксированным значением: другое значение схема не принимает. С версией файла AOSR.xsd (1.0.0) он не связан.',
      },
      {
        q: 'Как в акте указать приложения?',
        a: 'В необязательном блоке attachmentsList: каждое приложение — исполнительная схема (наименование, номер, идентификатор документа), результат экспертизы или иной документ. Документы о качестве материалов сюда не вносятся — так сказано в пояснении к элементу в самой схеме.',
      },
    ],
    related: [
      { label: 'Форма АОСР: состав и подписанты', href: '/formy/aosr' },
      { label: 'Что такое АОСР', href: '/glossariy/aosr' },
      { label: 'Бланк АОСР', href: '/shablony/aosr' },
    ],
  },

  // Источник: aok/idActs/AOOK.xsd и те же types/*, что у АОСР (файлы совпадают побайтно)
  {
    slug: 'aook',
    code: 'АООК',
    group: 'Акты',
    xsdFile: 'idActs/AOOK.xsd',
    rootElement: 'aook',
    namespace: 'http://idActs/AOOK.xsd',
    schemaVersion: '1.0.0',
    short: 'Акт ответственных конструкций',
    name: 'Акт освидетельствования ответственных конструкций',
    h1: 'XSD-схема акта освидетельствования ответственных конструкций (АООК)',
    metaTitle: 'XSD-схема АООК: элементы и ошибки проверки',
    metaDescription:
      'XSD-схема АООК (AOOK.xsd): элементы акта ответственных конструкций, блок разрешённой нагрузки, пример XML и ошибки проверки по схеме.',
    teaser:
      'Корневой элемент aook. В отличие от АОСР обязательны материалы, документы о соответствии и блок permittedActions — разрешённое использование конструкций.',
    plain:
      'Схема AOOK.xsd описывает акт освидетельствования ответственных конструкций: корневой элемент aook, подписываемая часть actInfo. В отличие от акта скрытых работ здесь обязательны перечень конструкций inspectedCriticalConstructionsList, материалы, документы о соответствии examinationDocuments и блок permittedActions — разрешённое использование конструкций: по назначению, с частичным нагружением или с полным при выполнении условий.',
    fields: [
      ...actHead('aook'),
      {
        name: 'ct:commonActInfoGroup',
        type: 'группа элементов',
        required: true,
        note: 'Общие блоки актов, те же, что в АОСР: permanentObjectInfo, застройщик или технический заказчик, buildingContractor, projectDocumentationContractor, documentInfo и представители',
      },
      {
        name: 'criticalConstructionsInspector',
        type: 'ct:shortIndividualEntrepreneurOrLegalEntityAndId',
        required: true,
        note: 'Лицо, выполнившее конструкции: наименование юрлица или ФИО предпринимателя и participantId',
      },
      {
        name: 'inspectedCriticalConstructionsList/inspectedCriticalConstructionsListItem',
        type: 'вложенный список, от 1',
        required: true,
        note: 'По каждой конструкции: workAndControlJournalsRecords, наименование и обозначение structureElementName, местоположение location. Количество structureAmountInfo — необязательно',
      },
      {
        name: 'workAndProjectDocumentationsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Разделы проектной или рабочей документации и организация, выполнившая раздел',
      },
      {
        name: 'inspectedHiddenWorksList/inspectedHiddenWorksListItem',
        type: 'ct:hiddenWork',
        required: false,
        note: 'Скрытые работы, выполненные в отношении конструкции, с реквизитами актов',
      },
      {
        name: 'usedMaterialslist/usedMaterialslistItem',
        type: 'ct:material',
        required: true,
        note: 'Материалы — здесь блок обязателен. Имя пишется со строчной l: usedMaterialslist',
      },
      {
        name: 'examinationDocuments',
        type: 'ct:examinationDocuments',
        required: true,
        note: 'Исполнительные схемы и результаты экспертиз, обследований, лабораторных и иных испытаний — обязателен хотя бы один из двух списков',
      },
      {
        name: 'trialDocsList/trialDoc',
        type: 'ct:docBaseInfoWithFile + trialName',
        required: false,
        note: 'Документы по результатам испытаний и опробований: реквизиты, файл и наименование испытания trialName',
      },
      {
        name: 'worksDates',
        type: 'ct:dateInterval',
        required: true,
        note: 'Даты начала и окончания работ. Имя — во множественном числе, в отличие от worksDate в АОСР',
      },
      {
        name: 'accordantWorkAndProjectDocumentation',
        type: 'ct:accordantWorkAndProjectDocumentation',
        required: true,
        note: 'Требования, которым соответствуют конструкции: разделы документации и перечень технических регламентов, иных нормативных правовых актов',
      },
      {
        name: 'permittedActions',
        type: 'один из вариантов',
        required: true,
        note: 'allowedToUseForPurpose, allowedToUseWithPartLoad с долей нагрузки partLoadPercentage или allowedToUseWithFullLoadWithConditions со списком условий. Дополнительно — allowedToPerformFollowingWorks',
      },
      {
        name: 'attachmentslist/attachmentslistItem',
        type: 'ct:actAttachment',
        required: false,
        note: 'Приложения. Имя элемента — тоже со строчной l',
      },
      ...ACT_TAIL,
    ],
    xmlNote:
      'Пример, значения вымышлены. Общие блоки акта, ссылки на записи журналов, местоположение и списки документации свёрнуты в комментарии; полный документ проходит проверку по AOOK.xsd.',
    xml: xmlLines(`
<cf:aook schemaVersion="draft.1"
    xmlns:bd="http://types/BaseDocument.xsd"
    xmlns:cf="http://idActs/AOOK.xsd"
    xmlns:ct="http://types/CommonTypes.xsd">
  <bd:uuid>00000000-0000-4000-8000-000000000100</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:actInfo id="actInfo">
    <!-- … общие блоки акта, criticalConstructionsInspector -->
    <cf:inspectedCriticalConstructionsList>
      <cf:inspectedCriticalConstructionsListItem>
        <!-- … workAndControlJournalsRecords -->
        <cf:structureElementName>Колонны монолитные К-14</cf:structureElementName>
        <cf:structureAmountInfo>
          <cf:amount>12</cf:amount>
          <cf:unit>шт</cf:unit>
        </cf:structureAmountInfo>
        <!-- … location -->
      </cf:inspectedCriticalConstructionsListItem>
    </cf:inspectedCriticalConstructionsList>
    <!-- … workAndProjectDocumentationsList -->
    <cf:usedMaterialslist>
      <cf:usedMaterialslistItem>
        <ct:name>Бетон тяжёлый B25</ct:name>
        <ct:incomingMaterialControlJournalRecordId>00000000-0000-4000-8000-000000000031</ct:incomingMaterialControlJournalRecordId>
      </cf:usedMaterialslistItem>
    </cf:usedMaterialslist>
    <cf:examinationDocuments>
      <ct:obligatoryAsBuiltSchemas>
        <ct:asBuiltSchemasList>
          <ct:asBuiltSchemasListItem>
            <ct:name>Исполнительная схема колонн</ct:name>
            <ct:number>ИС-14</ct:number>
            <ct:date>2026-08-09</ct:date>
            <ct:docId>00000000-0000-4000-8000-000000000040</ct:docId>
          </ct:asBuiltSchemasListItem>
        </ct:asBuiltSchemasList>
      </ct:obligatoryAsBuiltSchemas>
    </cf:examinationDocuments>
    <cf:worksDates>
      <ct:beginDate>2026-07-28</ct:beginDate>
      <ct:endDate>2026-08-09</ct:endDate>
    </cf:worksDates>
    <!-- … accordantWorkAndProjectDocumentation -->
    <cf:permittedActions>
      <cf:allowedToUseWithPartLoad>
        <cf:partLoadPercentage>70</cf:partLoadPercentage>
      </cf:allowedToUseWithPartLoad>
      <cf:allowedToPerformFollowingWorks>
        <cf:worksName>Устройство опалубки перекрытия</cf:worksName>
      </cf:allowedToPerformFollowingWorks>
    </cf:permittedActions>
  </cf:actInfo>
  <cf:actsServiceAttributes>
    <ct:status>
      <ct:docStatus>Created</ct:docStatus>
    </ct:status>
    <ct:senderId>00000000-0000-4000-8000-000000000009</ct:senderId>
  </cf:actsServiceAttributes>
</cf:aook>
`),
    errors: [
      {
        kind: 'Имя элемента из другой схемы',
        message:
          "Element '{http://idActs/AOOK.xsd}usedMaterialsList': This element is not expected. Expected is one of ( {http://idActs/AOOK.xsd}inspectedHiddenWorksList, {http://idActs/AOOK.xsd}usedMaterialslist ).",
        cause:
          'Блок материалов назван как в схеме АОСР. В AOOK.xsd то же по смыслу поле называется usedMaterialslist — со строчной l. Так же отличаются attachmentslist и worksDates.',
        fix: 'Писать имена буква в букву по схеме именно этого акта. Регистр в XML значим: usedMaterialsList и usedMaterialslist — разные элементы.',
      },
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://idActs/AOOK.xsd}worksDates': This element is not expected. Expected is ( {http://idActs/AOOK.xsd}examinationDocuments ).",
        cause:
          'Пропущен блок examinationDocuments. В АОСР он необязателен, в АООК — обязателен, поэтому валидатор не ждёт даты работ, пока не встретит документы о соответствии.',
        fix: 'Передать examinationDocuments хотя бы с одной исполнительной схемой или одним результатом экспертизы, обследования, испытания.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://idActs/AOOK.xsd}partLoadPercentage': '70,5' is not a valid value of the atomic type '{http://types/BaseTypes.xsd}positiveDecimals'.",
        cause:
          'Доля проектной нагрузки записана с запятой. Тип positiveDecimals — десятичное число больше нуля, разделитель — точка.',
        fix: 'Заменить запятую на точку: 70.5. Ноль и отрицательное значение схема тоже не принимает.',
      },
      {
        kind: 'Не выбран обязательный вариант',
        message:
          "Element '{http://idActs/AOOK.xsd}allowedToPerformFollowingWorks': This element is not expected. Expected is one of ( {http://idActs/AOOK.xsd}allowedToUseForPurpose, {http://idActs/AOOK.xsd}allowedToUseWithPartLoad, {http://idActs/AOOK.xsd}allowedToUseWithFullLoadWithConditions ).",
        cause:
          'В permittedActions указано только разрешение на последующие работы. Сначала схема требует один из трёх вариантов использования конструкций.',
        fix: 'Добавить перед allowedToPerformFollowingWorks ровно один вариант: по назначению, с частичным нагружением или с полным при выполнении условий.',
      },
    ],
    faq: [
      {
        q: 'Чем схема АООК отличается от схемы АОСР?',
        a: 'Предмет акта — конструкции, а не работы: вместо worksList передаётся inspectedCriticalConstructionsList. Материалы и документы о соответствии examinationDocuments обязательны, а не опциональны. Вместо списка разрешённых работ — блок permittedActions с вариантом использования конструкций.',
      },
      {
        q: 'Обязателен ли в АООК представитель проектировщика?',
        a: 'Нет: элемент projDocContractRepresentative в схеме необязателен. По пояснению в схеме он заполняется, когда осуществляется авторский надзор. Сама организация-проектировщик projectDocumentationContractor обязательна.',
      },
      {
        q: 'Есть ли в схеме отдельное поле для прочности бетона?',
        a: 'Нет. Числовых результатов испытаний в схеме нет — передаются документы: исполнительные схемы и результаты экспертиз, обследований, лабораторных и иных испытаний в блоке examinationDocuments, а также необязательный список trialDocsList.',
      },
      {
        q: 'Как указать разрешённую нагрузку на конструкцию?',
        a: 'В блоке permittedActions выбирается один вариант: allowedToUseForPurpose — использование по назначению, allowedToUseWithPartLoad — с нагружением в доле от проектной нагрузки (partLoadPercentage, проценты), allowedToUseWithFullLoadWithConditions — полное нагружение при выполнении перечисленных условий.',
      },
      {
        q: 'Почему имена элементов не совпадают с АОСР?',
        a: 'Так записано в самих схемах: в AOOK.xsd элементы называются usedMaterialslist, attachmentslist и worksDates, в AOSR.xsd — usedMaterialsList, attachmentsList и worksDate. Проверка различает регистр, поэтому перенести блок из одного акта в другой без правки имён нельзя.',
      },
    ],
    related: [
      { label: 'Форма АООК: состав и подписанты', href: '/formy/aook' },
      { label: 'Что такое АООК', href: '/glossariy/aook' },
      { label: 'Бланк АООК', href: '/shablony/aook' },
    ],
  },

  // Источник: aou/idActs/AOUSITO.xsd и те же types/*, что у АОСР
  {
    slug: 'aousito',
    code: 'АОУСИТО',
    group: 'Акты',
    xsdFile: 'idActs/AOUSITO.xsd',
    rootElement: 'aousito',
    namespace: 'http://idActs/AOUSITO.xsd',
    schemaVersion: '1.0.0',
    short: 'Акт участков сетей',
    name: 'Акт освидетельствования участков сетей инженерно-технического обеспечения',
    h1: 'XSD-схема акта освидетельствования участков сетей (АОУСИТО)',
    metaTitle: 'XSD-схема АОУСИТО: элементы и ошибки',
    metaDescription:
      'XSD-схема АОУСИТО (AOUSITO.xsd): элементы акта участков сетей инженерно-технического обеспечения, пример XML и ошибки проверки по схеме.',
    teaser:
      'Корневой элемент aousito. Обязательны перечень участков, скрытые работы с реквизитами актов, материалы и документы о соответствии.',
    plain:
      'Схема AOUSITO.xsd описывает акт освидетельствования участков сетей инженерно-технического обеспечения: корневой элемент aousito, подписываемая часть actInfo. От акта скрытых работ её отличают обязательный перечень скрытых работ hiddenWorksList с реквизитами актов, обязательные материалы и документы о соответствии, а также необязательные сведения о лице, эксплуатирующем сети, технических условиях и испытаниях.',
    fields: [
      ...actHead('aousito'),
      {
        name: 'ct:commonActInfoGroup',
        type: 'группа элементов',
        required: true,
        note: 'Общие блоки актов, те же, что в АОСР: permanentObjectInfo, застройщик или технический заказчик, buildingContractor, projectDocumentationContractor, documentInfo и представители',
      },
      {
        name: 'utilitySystemsOperator',
        type: 'ct:organizationWithId',
        required: false,
        note: 'Лицо, ответственное за эксплуатацию сетей. По пояснению в схеме заполняется при наличии организации, эксплуатирующей сети',
      },
      {
        name: 'utilitySystemsOperatorRepresentative',
        type: 'ct:actsRepresentativeWithIdAndOrder',
        required: false,
        note: 'Представитель этого лица: фамилия, имя, должность, personId и распорядительный документ',
      },
      {
        name: 'inspectedUtilitySystemsSectionsList/inspectedUtilitySystemsSectionsListItem',
        type: 'вложенный список, от 1',
        required: true,
        note: 'По каждому участку: workAndControlJournalsRecords, наименование и обозначение utilitySystemsSectionName, местоположение location. Идентификатор structureElementId необязателен, тип — GUID',
      },
      {
        name: 'workAndProjectDocumentationsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Разделы проектной или рабочей документации и организация, выполнившая раздел',
      },
      {
        name: 'technicalConditions',
        type: 'вложенный тип',
        required: false,
        note: 'Технические условия подключения: документ technicalConditionsDoc с файлом и организация technicalConditionsOrganization, выдавшая условия',
      },
      {
        name: 'hiddenWorksList/hiddenWorksListItem',
        type: 'ct:hiddenWork',
        required: true,
        note: 'Скрытые работы по участку — не меньше одной. У каждой: описание hiddenWorkInfo, место location и реквизиты акта documentInfo',
      },
      {
        name: 'usedMaterialsList/usedMaterialsListItem',
        type: 'ct:material',
        required: true,
        note: 'Материалы — блок обязателен. У каждого — name и идентификатор записи журнала входного контроля',
      },
      {
        name: 'requirementsComplianceConfirmationInfo',
        type: 'вложенный тип',
        required: true,
        note: 'Документы о соответствии участков требованиям: requirementsComplianceConfirmationDocuments — исполнительные схемы и результаты испытаний. Документ технических условий внутри блока необязателен',
      },
      {
        name: 'trialDocsList/trialDoc',
        type: 'ct:docBaseInfoWithFile + trialName',
        required: false,
        note: 'Документы по результатам испытаний и опробований: реквизиты, файл и наименование испытания trialName',
      },
      {
        name: 'worksDates',
        type: 'ct:dateInterval',
        required: true,
        note: 'Даты начала и окончания работ: beginDate и endDate в виде ГГГГ-ММ-ДД',
      },
      {
        name: 'accordantWorkAndProjectDocumentation',
        type: 'ct:accordantWorkAndProjectDocumentation',
        required: true,
        note: 'Требования, которым соответствуют предъявленные участки сетей',
      },
      {
        name: 'attachmentsList/attachmentsListItem',
        type: 'ct:actAttachment',
        required: false,
        note: 'Приложения: исполнительная схема, результат экспертизы или иной документ',
      },
      {
        name: 'signatures',
        type: 'ct:commonActSignaturesGroup',
        required: false,
        note: 'Электронные подписи представителей; кроме общих — utilitySystemsOperatorRepresentativeSignature. По схеме блок необязателен',
      },
      {
        name: 'actsServiceAttributes',
        type: 'ct:docServiceAttributes',
        required: true,
        note: 'Служебные атрибуты: статус из перечисления и идентификатор отправителя senderId',
      },
    ],
    xmlNote:
      'Пример, значения вымышлены. Общие блоки акта, ссылки на записи журналов, материалы, реквизиты акта скрытых работ и списки документации свёрнуты в комментарии; полный документ проходит проверку по AOUSITO.xsd.',
    xml: xmlLines(`
<cf:aousito schemaVersion="draft.1"
    xmlns:bd="http://types/BaseDocument.xsd"
    xmlns:cf="http://idActs/AOUSITO.xsd"
    xmlns:ct="http://types/CommonTypes.xsd">
  <bd:uuid>00000000-0000-4000-8000-000000000100</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:actInfo id="actInfo">
    <!-- … общие блоки акта -->
    <cf:inspectedUtilitySystemsSectionsList>
      <cf:inspectedUtilitySystemsSectionsListItem>
        <!-- … workAndControlJournalsRecords -->
        <cf:utilitySystemsSectionName>Водопровод В1, участок от ввода до водомерного узла</cf:utilitySystemsSectionName>
        <cf:location>
          <ct:place>Подвал, оси 1-4</ct:place>
        </cf:location>
      </cf:inspectedUtilitySystemsSectionsListItem>
    </cf:inspectedUtilitySystemsSectionsList>
    <!-- … workAndProjectDocumentationsList -->
    <cf:hiddenWorksList>
      <cf:hiddenWorksListItem>
        <ct:hiddenWorkInfo>
          <ct:workName>Гидравлическое испытание трубопровода</ct:workName>
        </ct:hiddenWorkInfo>
        <ct:location>
          <ct:place>Подвал, оси 1-4</ct:place>
        </ct:location>
        <!-- … documentInfo: реквизиты акта скрытых работ -->
      </cf:hiddenWorksListItem>
    </cf:hiddenWorksList>
    <!-- … usedMaterialsList -->
    <cf:requirementsComplianceConfirmationInfo>
      <cf:requirementsComplianceConfirmationDocuments>
        <!-- … obligatoryAsBuiltSchemas: исполнительные схемы -->
      </cf:requirementsComplianceConfirmationDocuments>
    </cf:requirementsComplianceConfirmationInfo>
    <cf:worksDates>
      <ct:beginDate>2026-07-28</ct:beginDate>
      <ct:endDate>2026-08-09</ct:endDate>
    </cf:worksDates>
    <!-- … accordantWorkAndProjectDocumentation -->
  </cf:actInfo>
  <cf:actsServiceAttributes>
    <ct:status>
      <ct:docStatus>Created</ct:docStatus>
    </ct:status>
    <ct:senderId>00000000-0000-4000-8000-000000000009</ct:senderId>
  </cf:actsServiceAttributes>
</cf:aousito>
`),
    errors: [
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://idActs/AOUSITO.xsd}usedMaterialsList': This element is not expected. Expected is one of ( {http://idActs/AOUSITO.xsd}technicalConditions, {http://idActs/AOUSITO.xsd}hiddenWorksList ).",
        cause:
          'Пропущен перечень скрытых работ. Валидатор сообщает об этом через следующий элемент: материалы встретились раньше, чем обязательный hiddenWorksList.',
        fix: 'Передать hiddenWorksList хотя бы с одной скрытой работой, выполненной на участке сети.',
      },
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://idActs/AOUSITO.xsd}hiddenWorksListItem': Missing child element(s). Expected is ( {http://types/CommonTypes.xsd}documentInfo ).",
        cause:
          'Скрытая работа названа и привязана к месту, но не указан акт, которым она освидетельствована. Реквизиты акта documentInfo в этом типе обязательны.',
        fix: 'Добавить documentInfo: наименование, идентификатор документа, номер, дату и редакцию акта скрытых работ.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://idActs/AOUSITO.xsd}structureElementId': [facet 'pattern'] The value 'В1-01' is not accepted by the pattern '[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}'.",
        cause:
          'В идентификатор структурного элемента записано обозначение участка по проекту. Тип элемента — GUID.',
        fix: 'Обозначение участка передаётся в utilitySystemsSectionName. Элемент structureElementId необязателен: нет идентификатора формата GUID — элемент не передаётся.',
      },
      {
        kind: 'Нарушен порядок элементов',
        message:
          "Element '{http://idActs/AOUSITO.xsd}utilitySystemsOperatorRepresentative': This element is not expected. Expected is ( {http://idActs/AOUSITO.xsd}workAndProjectDocumentationsList ).",
        cause:
          'Представитель эксплуатирующей организации стоит после перечня участков. По схеме оба блока о лице, эксплуатирующем сети, идут сразу за общими блоками акта.',
        fix: 'Перенести utilitySystemsOperator и utilitySystemsOperatorRepresentative перед inspectedUtilitySystemsSectionsList.',
      },
    ],
    faq: [
      {
        q: 'Чем схема АОУСИТО отличается от схемы АОСР?',
        a: 'Предмет акта — участки сетей (inspectedUtilitySystemsSectionsList), а не работы. Обязательны перечень скрытых работ hiddenWorksList, материалы и блок документов о соответствии. Списка разрешённых последующих работ в этой схеме нет.',
      },
      {
        q: 'Обязателен ли представитель эксплуатирующей организации?',
        a: 'Нет. Элементы utilitySystemsOperator и utilitySystemsOperatorRepresentative необязательны: по пояснению в схеме сведения о лице, ответственном за эксплуатацию сетей, заполняются при наличии такой организации.',
      },
      {
        q: 'Нужно ли передавать технические условия?',
        a: 'По схеме блок technicalConditions необязателен. Если он передан, в нём обязательны документ технических условий с прикреплённым файлом и организация, выдавшая условия.',
      },
      {
        q: 'Как указать скрытые работы по участку сети?',
        a: 'В блоке hiddenWorksList — не меньше одной работы. По каждой передаются описание с наименованием работы, местоположение и реквизиты акта, которым работа освидетельствована: наименование, идентификатор, номер, дата и редакция.',
      },
      {
        q: 'Куда вносятся результаты испытаний сети?',
        a: 'В необязательный список trialDocsList: по каждому испытанию — наименование, номер и дата документа, прикреплённый файл и наименование испытания trialName. Результаты экспертиз и обследований можно передать и в блоке документов о соответствии.',
      },
    ],
    related: [
      { label: 'Что такое скрытые работы', href: '/glossariy/skrytye-raboty' },
      { label: 'Форма АОСР: состав и подписанты', href: '/formy/aosr' },
      { label: 'Исполнительная документация для инженера ПТО', href: '/pto' },
    ],
  },

  // Источник: agro/idActs/AOGROOKS.xsd и те же types/*, что у АОСР.
  // Страница заняла место удалённой «исполнительной съёмки» (/isup/geo): схемы
  // с точками, отклонениями и допусками не существует, а этот акт — настоящий.
  {
    slug: 'aogroks',
    code: 'АОГРОКС',
    group: 'Акты',
    xsdFile: 'idActs/AOGROOKS.xsd',
    rootElement: 'aogrooks',
    namespace: 'http://idActs/AOGROOKS.xsd',
    schemaVersion: '1.0.0',
    short: 'Акт геодезической разбивочной основы',
    name: 'Акт освидетельствования геодезической разбивочной основы объекта капитального строительства',
    h1: 'XSD-схема акта освидетельствования геодезической разбивочной основы (АОГРОКС)',
    metaTitle: 'XSD-схема АОГРОКС: элементы и ошибки',
    metaDescription:
      'XSD-схема АОГРОКС (AOGROOKS.xsd): элементы акта освидетельствования геодезической разбивочной основы, пример XML и ошибки проверки по схеме.',
    teaser:
      'Корневой элемент aogrooks. Координат и отметок в XML нет: названы документация и нормативные акты, а исполнительная схема и ведомость координат идут приложениями.',
    plain:
      'Схема AOGROOKS.xsd описывает акт освидетельствования геодезической разбивочной основы объекта капитального строительства: корневой элемент aogrooks, подписываемая часть actInfo. Предмет освидетельствования inspectionObject — объект со ссылками на записи журналов; блок geodeticSurveyMarkersInspection называет документацию и нормативные акты, которым соответствуют знаки разбивочной основы. Координат, отметок и отклонений в самой схеме нет: исполнительная схема и ведомость координат и отметок передаются приложениями.',
    fields: [
      ...actHead('aogrooks'),
      {
        name: 'ct:commonActInfoGroup',
        type: 'группа элементов',
        required: true,
        note: 'Общие блоки актов, те же, что в АОСР: permanentObjectInfo, застройщик или технический заказчик, buildingContractor, projectDocumentationContractor, documentInfo и представители',
      },
      {
        name: 'inspectionObject',
        type: 'вложенный тип',
        required: true,
        note: 'Предмет освидетельствования: наименование объекта permanentObjectName, его идентификатор permanentObjectId и записи журналов workAndControlJournalsRecords',
      },
      {
        name: 'geodeticSurveyMarkersInspection',
        type: 'вложенный тип',
        required: true,
        note: 'Требования, которым соответствуют знаки разбивочной основы, их координаты, отметки, места установки и способы закрепления: документация и нормативные акты',
      },
      {
        name: 'workAndProjectDocumentationsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Внутри geodeticSurveyMarkersInspection: разделы проектной или рабочей документации и организация, выполнившая раздел',
      },
      {
        name: 'ntd',
        type: 'ct:ntd',
        required: true,
        note: 'Там же: перечень технических регламентов и иных нормативных правовых актов',
      },
      {
        name: 'attachmentsList/attachmentsListItem',
        type: 'один из вариантов',
        required: false,
        note: 'Приложения: исполнительная схема или чертёж asBuiltSchema (наименование, номер, необязательная дата asBuiltSchemaDate, идентификатор docId) либо ведомость координат и отметок coordinatesRecords с прикреплённым файлом',
      },
      ...ACT_TAIL,
    ],
    xmlNote:
      'Пример, значения вымышлены. Общие блоки акта, ссылки на записи журналов и список документации свёрнуты в комментарии; полный документ проходит проверку по AOGROOKS.xsd.',
    xml: xmlLines(`
<cf:aogrooks schemaVersion="draft.1"
    xmlns:bd="http://types/BaseDocument.xsd"
    xmlns:cf="http://idActs/AOGROOKS.xsd"
    xmlns:ct="http://types/CommonTypes.xsd">
  <bd:uuid>00000000-0000-4000-8000-000000000100</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:actInfo id="actInfo">
    <!-- … общие блоки акта -->
    <cf:inspectionObject>
      <cf:permanentObjectName>Жилой дом, корпус 2</cf:permanentObjectName>
      <cf:permanentObjectId>00000000-0000-4000-8000-000000000001</cf:permanentObjectId>
      <!-- … workAndControlJournalsRecords -->
    </cf:inspectionObject>
    <cf:geodeticSurveyMarkersInspection>
      <!-- … workAndProjectDocumentationsList -->
      <cf:ntd>
        <ct:technicalRegulationDetailsList>
          <ct:technicalRegulationDetailsListItem>
            <ct:name>Геодезические работы в строительстве</ct:name>
            <ct:number>СП 126.13330.2017</ct:number>
          </ct:technicalRegulationDetailsListItem>
        </ct:technicalRegulationDetailsList>
      </cf:ntd>
    </cf:geodeticSurveyMarkersInspection>
    <cf:attachmentsList>
      <cf:attachmentsListItem>
        <cf:asBuiltSchema>
          <ct:name>Схема геодезической разбивочной основы</ct:name>
          <ct:number>ГРО-1</ct:number>
          <cf:asBuiltSchemaDate>2026-03-01</cf:asBuiltSchemaDate>
          <cf:docId>00000000-0000-4000-8000-000000000041</cf:docId>
        </cf:asBuiltSchema>
      </cf:attachmentsListItem>
    </cf:attachmentsList>
  </cf:actInfo>
  <cf:actsServiceAttributes>
    <ct:status>
      <ct:docStatus>Created</ct:docStatus>
    </ct:status>
    <ct:senderId>00000000-0000-4000-8000-000000000009</ct:senderId>
  </cf:actsServiceAttributes>
</cf:aogrooks>
`),
    errors: [
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://idActs/AOGROOKS.xsd}geodeticSurveyMarkersInspection': Missing child element(s). Expected is ( {http://idActs/AOGROOKS.xsd}ntd ).",
        cause:
          'Документация названа, а нормативные акты — нет. Перечень технических регламентов и иных нормативных правовых актов ntd в этом блоке обязателен.',
        fix: 'Добавить ntd хотя бы с одним документом: наименование и номер.',
      },
      {
        kind: 'Нарушен порядок элементов',
        message: "Element '{http://idActs/AOGROOKS.xsd}asBuiltSchemaDate': This element is not expected.",
        cause:
          'В реквизитах исполнительной схемы дата стоит после идентификатора. По схеме порядок такой: наименование, номер, дата, идентификатор документа.',
        fix: 'Поставить asBuiltSchemaDate перед docId. Дата необязательна, но если она есть — только на своём месте.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://idActs/AOGROOKS.xsd}permanentObjectId': [facet 'pattern'] The value '77-0412-2026' is not accepted by the pattern '[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}'.",
        cause:
          'В идентификатор объекта записан внутренний номер. Тип элемента — GUID: 32 шестнадцатеричных знака строчными буквами в группах 8-4-4-4-12.',
        fix: 'Передавать идентификатор объекта в формате GUID. Откуда его брать, схема не определяет — уточните у оператора системы, в которую подаётся акт.',
      },
      {
        kind: 'Элемент из другой схемы',
        message:
          "Element '{http://idActs/AOGROOKS.xsd}usedMaterialsList': This element is not expected. Expected is ( {http://idActs/AOGROOKS.xsd}attachmentsList ).",
        cause:
          'В акт перенесён блок материалов из схемы АОСР. В AOGROOKS.xsd материалов нет: после требований к знакам разбивочной основы допустимы только приложения.',
        fix: 'Убрать блок. Из схемы акта скрытых работ сюда переносятся только общие блоки и служебные атрибуты.',
      },
    ],
    faq: [
      {
        q: 'Есть ли в схеме координаты и отметки знаков?',
        a: 'Нет. Координаты и отметки в XML акта не передаются: схема называет документацию и нормативные акты, которым соответствуют знаки. Ведомость координат и отметок прикладывается файлом — элемент coordinatesRecords в блоке приложений.',
      },
      {
        q: 'Чем схема АОГРОКС отличается от схемы АОСР?',
        a: 'В ней нет работ, материалов, дат выполнения работ и списка разрешённых последующих работ. Вместо них — предмет освидетельствования inspectionObject и блок требований к знакам разбивочной основы. Общие блоки акта, подписи и служебные атрибуты те же.',
      },
      {
        q: 'Обязательны ли приложения к акту?',
        a: 'По схеме блок attachmentsList необязателен. Если он передан, в нём должно быть не меньше одного приложения: исполнительная схема или чертёж либо ведомость координат и отметок.',
      },
      {
        q: 'Нужны ли в акте ссылки на записи общего журнала работ?',
        a: 'Да. Элемент workAndControlJournalsRecords внутри inspectionObject обязателен, и в нём должна быть хотя бы одна запись общего журнала работ — её идентификатор формата GUID.',
      },
      {
        q: 'Как в XML описывается исполнительная схема разбивочной основы?',
        a: 'Только реквизитами: наименование, номер, необязательная дата и идентификатор документа. Сам чертёж в XML не описывается — отдельной XSD-схемы для исполнительной схемы в комплекте нет.',
      },
    ],
    related: [
      { label: 'Бланк акта геодезической разбивочной основы', href: '/shablony/aogroks' },
      { label: 'Что такое исполнительная схема', href: '/glossariy/ispolnitelnaya-shema' },
      { label: 'Форма исполнительной схемы', href: '/formy/ispolnitelnaya-shema' },
    ],
  },

  // Источник: ozr/idJournals/GeneralWorkJournal.xsd, ozr/idJournals/WorkInfo.xsd,
  // остальные корневые схемы каталога ozr/ и ozr/types/* (пространство имён v_16_2)
  {
    slug: 'ozhr',
    code: 'ОЖР',
    group: 'Журналы',
    xsdFile: 'idJournals/GeneralWorkJournal.xsd',
    rootElement: 'generalWorkJournal',
    namespace: 'http://v_16_2/idJournals/GeneralWorkJournal.xsd',
    schemaVersion: '4.0',
    short: 'Общий журнал работ',
    name: 'Общий журнал работ',
    h1: 'XSD-схема общего журнала работ (ОЖР)',
    metaTitle: 'XSD-схема ОЖР: комплект файлов и записи',
    metaDescription:
      'XSD-схема общего журнала работ: комплект из десяти схем, мастер-файл generalWorkJournal, запись о работе workInfo, пример XML и ошибки проверки.',
    teaser:
      'Не один файл, а комплект: мастер-файл generalWorkJournal с титулом и разделами и отдельные файлы записей о работах, представителей, контроля и надзора.',
    plain:
      'Общий журнал работ в XML — не один файл, а комплект. Мастер-схема GeneralWorkJournal.xsd с корневым элементом generalWorkJournal описывает титул и шесть разделов журнала, причём разделы 1, 3 и 6 в ней — списки идентификаторов. Сами записи о работах лежат в отдельных файлах по схеме WorkInfo.xsd, сведения о представителях, строительном контроле и государственном строительном надзоре — в своих. В комплекте десять корневых схем, у каждой свой корневой элемент.',
    parts: [
      {
        file: 'idJournals/GeneralWorkJournal.xsd',
        root: 'generalWorkJournal',
        note: 'Общий журнал работ: титул и шесть разделов',
      },
      {
        file: 'idJournals/WorkInfo.xsd',
        root: 'workInfo',
        note: 'Запись о работе в разделе 3 общего журнала работ',
      },
      {
        file: 'idJournals/generalWorkJournalTitlePage.xsd',
        root: 'generalWorkJournalTitlePage',
        note: 'Титул общего журнала работ для регистрации',
      },
      {
        file: 'participants/Participants.xsd',
        root: 'participants',
        note: 'Данные застройщика о представителях',
      },
      {
        file: 'participants/BuildingParticipants.xsd',
        root: 'buildingParticipants',
        note: 'Данные генподрядчика о представителях и инженерно-техническом персонале',
      },
      {
        file: 'participants/idConstructionControlRepresentative.xsd',
        root: 'idConstructionControlRepresentative',
        note: 'Представители лица, осуществляющего строительный контроль',
      },
      {
        file: 'participants/idDesignerSupervisionRepresentative.xsd',
        root: 'idDesignerSupervisionRepresentative',
        note: 'Представители лица, осуществляющего авторский надзор',
      },
      {
        file: 'idCommon/BuildingInfo.xsd',
        root: 'buildingInfo',
        note: 'Регистрационная надпись государственного строительного надзора',
      },
      {
        file: 'sk/sk5111.xsd',
        root: 'sk5111',
        note: 'Результат контрольного мероприятия',
      },
      {
        file: 'gsn/gsn35.xsd',
        root: 'gsn35',
        note: 'Сведения о государственном строительном надзоре',
      },
    ],
    fields: [
      {
        name: 'generalWorkJournal/@schemaVersion',
        type: 'fixed="draft.1"',
        required: true,
        note: 'Атрибут корневого элемента каждой части комплекта. Единственное допустимое значение — draft.1',
      },
      {
        name: 'generalWorkJournal/docInfo',
        type: 'вложенный тип',
        required: true,
        note: 'Наименование документа name обязательно, номер number — нет',
      },
      {
        name: 'permanentObjectInfo',
        type: 'ct:permanentObjectInfo',
        required: true,
        note: 'Объект капитального строительства: наименование, адрес и идентификатор',
      },
      {
        name: 'constructionTypeName',
        type: 'перечисление',
        required: true,
        note: 'Одно из трёх значений строчными буквами: строительство, реконструкция, капитальный ремонт',
      },
      {
        name: 'developerWithRepresentatives | operatingPersonWithRepresentatives | regionalOperatorWithRepresentatives',
        type: 'один из вариантов',
        required: true,
        note: 'Застройщик, лицо, ответственное за эксплуатацию, или региональный оператор — с идентификаторами представителей',
      },
      {
        name: 'buildingContractorWithRepresentatives',
        type: 'вложенный тип',
        required: true,
        note: 'Лицо, осуществляющее строительство, и идентификаторы его представителей, в том числе по вопросам строительного контроля',
      },
      {
        name: 'permanentObjectCommonInfo',
        type: 'вложенный тип',
        required: true,
        note: 'Краткая проектная характеристика projectCharacteristics и дата начала строительства constructionStartDate; дата окончания необязательна',
      },
      {
        name: 'engineeringAndTechnicalPersonsIdsList',
        type: 'список bt:GUIDandUnderscore',
        required: true,
        note: 'Раздел 1: идентификаторы записей об инженерно-техническом персонале — GUID с подчёркиванием впереди',
      },
      {
        name: 'specialJournalsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Раздел 2: перечень специальных журналов и журналов авторского надзора',
      },
      {
        name: 'worksPerformingInfo',
        type: 'список bt:GUID',
        required: true,
        note: 'Раздел 3: идентификаторы записей о работах generalWorkJournalRecordId. Сами записи — в файлах по схеме WorkInfo.xsd',
      },
      {
        name: 'constructionControlRecordsList',
        type: 'ct:controlEventRecord',
        required: false,
        note: 'Раздел 4: сведения о строительном контроле',
      },
      {
        name: 'asBuiltDocumentationList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Раздел 5: перечень исполнительной документации — реквизиты документа, подписанты с признаком signatureIsPresent и предмет документирования docSubject',
      },
      {
        name: 'stateSupervisionInfo',
        type: 'список bt:GUID',
        required: false,
        note: 'Раздел 6: идентификаторы записей о государственном строительном надзоре',
      },
      {
        name: 'workInfo/arrayInfo',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Файл записей (WorkInfo.xsd): одна запись — подписываемая часть info и подпись signature',
      },
      {
        name: 'info/@id',
        type: 'bt:GUIDandUnderscore',
        required: true,
        note: 'Идентификатор подписываемой части записи: GUID с подчёркиванием впереди',
      },
      {
        name: 'workRecordInfo',
        type: 'вложенный тип',
        required: true,
        note: 'Идентификатор записи generalWorkJournalRecordId и дата выполнения работ workCompletionDate',
      },
      {
        name: 'constructionWorksInfoList | testingsInfoList',
        type: 'один из вариантов',
        required: true,
        note: 'В одной записи — либо работы, либо испытания. По каждой позиции наименование workName и местоположение location',
      },
      {
        name: 'workAndProjectDocumentation',
        type: 'ct:workAndProjectDocumentation',
        required: true,
        note: 'Разделы проектной или рабочей документации, по которым выполнялась работа',
      },
      {
        name: 'usedMaterials/usedMaterial',
        type: 'ct:material',
        required: false,
        note: 'Применённые материалы со ссылкой на запись журнала входного контроля',
      },
      {
        name: 'ntd',
        type: 'ct:ntd',
        required: true,
        note: 'Технические регламенты и иные нормативные правовые акты, по которым выполнялись работы',
      },
      {
        name: 'representative',
        type: 'ct:representative',
        required: true,
        note: 'Представитель лица, осуществляющего строительство, уполномоченный вносить записи: фамилия, имя, должность',
      },
      {
        name: 'signature',
        type: 'ct:signature',
        required: true,
        note: 'Подпись этого представителя. По схеме обязательна для каждой записи',
      },
    ],
    xmlNote:
      'Пример, значения вымышлены. Это файл записи о работе по схеме WorkInfo.xsd, а не мастер-файл журнала. Раздел документации и содержимое электронной подписи свёрнуты в комментарии; полный документ проходит проверку по WorkInfo.xsd.',
    xml: xmlLines(`
<cf:workInfo schemaVersion="draft.1"
    xmlns:bd="http://v_16_2/types/BaseDocument.xsd"
    xmlns:cf="http://v_16_2/idJournals/WorkInfo.xsd"
    xmlns:ct="http://v_16_2/types/CommonTypes.xsd"
    xmlns:sg="http://www.w3.org/2000/09/xmldsig#">
  <bd:uuid>00000000-0000-4000-8000-000000000300</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:permanentObjectId>00000000-0000-4000-8000-000000000001</cf:permanentObjectId>
  <cf:docInfo>
    <cf:name>Общий журнал работ</cf:name>
    <cf:number>1</cf:number>
  </cf:docInfo>
  <cf:arrayInfo>
    <cf:info id="_00000000-0000-4000-8000-000000000301">
      <cf:workRecordInfo>
        <cf:generalWorkJournalRecordId>00000000-0000-4000-8000-000000000020</cf:generalWorkJournalRecordId>
        <cf:workCompletionDate>2026-08-10</cf:workCompletionDate>
      </cf:workRecordInfo>
      <cf:workConditions>Без осадков, +18 °C</cf:workConditions>
      <cf:constructionWorksInfoList>
        <cf:constructionWorksInfoListItem>
          <ct:workName>Армирование плиты перекрытия</ct:workName>
          <ct:location>
            <ct:obligatoryAxes>
              <ct:axes>1-4/А-Г</ct:axes>
              <ct:floors>3</ct:floors>
            </ct:obligatoryAxes>
          </ct:location>
        </cf:constructionWorksInfoListItem>
      </cf:constructionWorksInfoList>
      <!-- … workAndProjectDocumentation -->
      <cf:ntd>
        <ct:technicalRegulationDetailsList>
          <ct:technicalRegulationDetailsListItem>
            <ct:name>Несущие и ограждающие конструкции</ct:name>
            <ct:number>СП 70.13330.2012</ct:number>
          </ct:technicalRegulationDetailsListItem>
        </ct:technicalRegulationDetailsList>
      </cf:ntd>
      <cf:representative>
        <ct:lastName>Иванов</ct:lastName>
        <ct:firstName>Иван</ct:firstName>
        <ct:middleName>Иванович</ct:middleName>
        <ct:position>Производитель работ</ct:position>
      </cf:representative>
    </cf:info>
    <cf:signature>
      <!-- … sg:Signature: содержимое электронной подписи -->
      <ct:personId>00000000-0000-4000-8000-000000000007</ct:personId>
    </cf:signature>
  </cf:arrayInfo>
</cf:workInfo>
`),
    errors: [
      {
        kind: 'Не то пространство имён',
        message:
          "Element '{http://idJournals/WorkInfo.xsd}workInfo': No matching global declaration available for the validation root.",
        cause:
          'Корневой элемент объявлен в пространстве имён без версии. У комплекта общего журнала работ адреса другие, чем у актов: в них есть сегмент v_16_2.',
        fix: 'Указать пространство имён буквально по схеме: http://v_16_2/idJournals/WorkInfo.xsd. Такое же по смыслу сообщение получится, если файл записи проверять по схеме мастер-файла: у каждой части комплекта своя корневая схема.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://v_16_2/idJournals/WorkInfo.xsd}info', attribute 'id': [facet 'pattern'] The value '00000000-0000-4000-8000-000000000301' is not accepted by the pattern '_[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}'.",
        cause:
          'Идентификатор подписываемой части записан как обычный GUID. Тип атрибута — GUID с подчёркиванием впереди.',
        fix: 'Добавить подчёркивание перед идентификатором в атрибуте id. Идентификатор самой записи generalWorkJournalRecordId пишется без подчёркивания.',
      },
      {
        kind: 'Выбрано два варианта вместо одного',
        message:
          "Element '{http://v_16_2/idJournals/WorkInfo.xsd}constructionWorksInfoList': This element is not expected. Expected is one of ( {http://v_16_2/idJournals/WorkInfo.xsd}asBuiltSchemas, {http://v_16_2/idJournals/WorkInfo.xsd}examResults, {http://v_16_2/idJournals/WorkInfo.xsd}workAndProjectDocumentation ).",
        cause:
          'В одной записи переданы и испытания, и работы. Схема допускает одно из двух: testingsInfoList или constructionWorksInfoList.',
        fix: 'Разнести работы и испытания по разным записям: каждая — свой элемент arrayInfo со своей подписываемой частью.',
      },
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://v_16_2/idJournals/WorkInfo.xsd}workCompletionDate': '10.08.2026' is not a valid value of the atomic type 'xs:date'.",
        cause:
          'Дата выполнения работ записана как в бумажном журнале. Тип xs:date принимает только вид ГГГГ-ММ-ДД.',
        fix: DATE_FIX,
      },
    ],
    faq: [
      {
        q: 'Общий журнал работ в XML — это один файл?',
        a: 'Нет. В комплекте схем десять корневых XSD: мастер-файл журнала, записи о работах, титул для регистрации, четыре файла сведений о представителях, регистрационная надпись, результат контрольного мероприятия и сведения о государственном строительном надзоре. «Комплид» выгружает части общего журнала одним ZIP-архивом.',
      },
      {
        q: 'Какая версия у схемы общего журнала работ?',
        a: 'В файлах комплекта, с которым работает «Комплид», у элемента xs:schema указана версия 4.0, а пространство имён содержит сегмент v_16_2. Атрибут schemaVersion в самом XML при этом равен draft.1 — другое значение схема не принимает.',
      },
      {
        q: 'Что обязательно в записи о работе?',
        a: 'Идентификатор записи и дата выполнения работ, перечень работ или испытаний с местоположением, раздел проектной или рабочей документации, нормативные акты, по которым выполнялась работа, сведения о представителе, вносящем запись, и его подпись.',
      },
      {
        q: 'Как запись журнала связана с актом скрытых работ?',
        a: 'Идентификатором. В записи это generalWorkJournalRecordId; тот же идентификатор указывается в акте в блоке workJournalRecords и в разделе 3 мастер-файла журнала. Проверка по схеме смотрит только на формат идентификатора: совпадение значений между файлами она не проверяет.',
      },
      {
        q: 'Есть ли в схеме отчётный период?',
        a: 'Обязательного периода выгрузки в схеме нет. У каждой записи есть дата выполнения работ workCompletionDate, а в необязательных общих сведениях о журнале — период worksPeriod, который в нём содержится. За какой срок выгружать журнал, из схемы не следует.',
      },
    ],
    related: [
      { label: 'Форма общего журнала работ', href: '/formy/ozhr' },
      { label: 'Что такое ОЖР', href: '/glossariy/ozhr' },
      { label: 'Бланк общего журнала работ', href: '/shablony/ozr' },
    ],
  },

  // Источник: jvk/idJournals/IncomingMaterialControlJournal.xsd,
  // jvk/sk/IncomingMaterialsControlInfo.xsd, jvk/sk/MaterialsSelection.xsd и jvk/types/*
  {
    slug: 'zhvk',
    code: 'ЖВК',
    group: 'Журналы',
    xsdFile: 'idJournals/IncomingMaterialControlJournal.xsd',
    rootElement: 'incomingMaterialControlJournal',
    namespace: 'http://idJournals/IncomingMaterialControlJournal.xsd',
    schemaVersion: null,
    short: 'Журнал входного контроля',
    name: 'Журнал входного контроля материалов',
    h1: 'XSD-схема журнала входного контроля (ЖВК)',
    metaTitle: 'XSD-схема ЖВК: три файла журнала',
    metaDescription:
      'XSD-схема журнала входного контроля: три файла комплекта, обязательные элементы записи о материале, пример XML и ошибки проверки по схеме.',
    teaser:
      'Комплект из трёх файлов: журнал с титулом и списком записей, сведения о верификации материалов и данные о представителях, ответственных за контроль.',
    plain:
      'Журнал входного контроля в XML — комплект из трёх файлов. Журнал по схеме IncomingMaterialControlJournal.xsd (корневой элемент incomingMaterialControlJournal) содержит титульный лист и список идентификаторов записей. Сами сведения о верификации материалов — дата поступления, поставщик, документы о качестве, количество, заключение — лежат в файле по схеме IncomingMaterialsControlInfo.xsd, а представители, ответственные за входной контроль, — в файле по схеме MaterialsSelection.xsd.',
    parts: [
      {
        file: 'idJournals/IncomingMaterialControlJournal.xsd',
        root: 'incomingMaterialControlJournal',
        note: 'Журнал: титульный лист и список идентификаторов записей',
      },
      {
        file: 'sk/IncomingMaterialsControlInfo.xsd',
        root: 'incomingMaterialsControlInfo',
        note: 'Сведения о входном контроле материалов и изделий — сами записи',
      },
      {
        file: 'sk/MaterialsSelection.xsd',
        root: 'materialsSelection',
        note: 'Общие данные к журналу: организации и представители, ответственные за входной контроль',
      },
    ],
    fields: [
      {
        name: 'incomingMaterialControlJournal/@schemaVersion',
        type: 'fixed="draft.1"',
        required: true,
        note: 'Атрибут корневого элемента каждой части комплекта. Единственное допустимое значение — draft.1',
      },
      {
        name: 'incomingMaterialControlJournalTitle',
        type: 'вложенный тип',
        required: true,
        note: 'Титульный лист: идентификатор объекта permanentObjectInfo (здесь это GUID, а не блок сведений) и организации с идентификаторами ответственных представителей',
      },
      {
        name: 'materialsOrItemsVerificationRecordsList',
        type: 'вложенный список, от 1',
        required: true,
        note: 'Список записей журнала: у каждой только идентификатор materialOrItemVerificationJournalRecordId',
      },
      {
        name: 'materialOrItemVerificationInfoSignedPart/@id',
        type: 'bt:GUIDandUnderscore',
        required: true,
        note: 'Файл сведений: идентификатор подписываемой части записи — GUID с подчёркиванием впереди',
      },
      {
        name: 'materialOrItemVerificationJournalRecordId',
        type: 'bt:GUID',
        required: true,
        note: 'Идентификатор записи. На него ссылаются акты: элемент incomingMaterialControlJournalRecordId в перечне материалов',
      },
      {
        name: 'deliveryDate',
        type: 'xs:date',
        required: true,
        note: 'Дата поступления в виде ГГГГ-ММ-ДД',
      },
      {
        name: 'transportInfo',
        type: 'вложенный тип',
        required: false,
        note: 'Тип транспорта transportType и номер transportNumber',
      },
      {
        name: 'supplier',
        type: 'вложенный тип',
        required: true,
        note: 'Поставщик: наименование organizationName обязательно, идентификатор участника participantId — нет',
      },
      {
        name: 'materialOrItemName',
        type: 'bt:notEmptyString',
        required: true,
        note: 'Наименование материала или изделия, его маркировка',
      },
      {
        name: 'qualityApproveDocuments',
        type: 'один из вариантов',
        required: true,
        note: 'Документы о качестве: список untypedQualityApproveDocumentsList или комплект typedQualityApproveDocuments. У документа — наименование, номер, дата и прикреплённый файл',
      },
      {
        name: 'packagingType',
        type: 'bt:notEmptyString',
        required: false,
        note: 'Вид упаковки',
      },
      {
        name: 'materialOrItemAdditionalInfo',
        type: 'вложенный тип',
        required: true,
        note: 'Количество amount (единица unit и значение value больше нуля) обязательно; масса weight и номер партии batchNumber — нет',
      },
      {
        name: 'samplingPlace, samplingDate',
        type: 'bt:notEmptyString, xs:date',
        required: false,
        note: 'Место и дата отбора образца, выборки или пробы',
      },
      {
        name: 'qualityConclusion',
        type: 'bt:notEmptyString',
        required: true,
        note: 'Заключение о качестве',
      },
      {
        name: 'signature',
        type: 'ct:signature',
        required: true,
        note: 'Подпись сотрудника. По схеме обязательна для каждой записи',
      },
      {
        name: 'validationResponsibleRepresentativeSignedPart',
        type: 'ct:representativeWithId + administrativeDocument',
        required: true,
        note: 'Файл общих данных: представитель, ответственный за верификацию, — фамилия, имя, должность, personId и распорядительный документ',
      },
    ],
    xmlNote:
      'Пример, значения вымышлены. Это файл сведений о входном контроле по схеме IncomingMaterialsControlInfo.xsd, а не файл журнала. Содержимое электронной подписи свёрнуто в комментарий; полный документ проходит проверку по этой схеме.',
    xml: xmlLines(`
<cf:incomingMaterialsControlInfo schemaVersion="draft.1"
    xmlns:bd="http://types/BaseDocument.xsd"
    xmlns:cf="http://sk/IncomingMaterialsControlInfo.xsd"
    xmlns:ct="http://types/CommonTypes.xsd"
    xmlns:sg="http://www.w3.org/2000/09/xmldsig#">
  <bd:uuid>00000000-0000-4000-8000-000000000200</bd:uuid>
  <bd:permanentObjectUUID>00000000-0000-4000-8000-000000000001</bd:permanentObjectUUID>
  <bd:edition>1</bd:edition>
  <cf:permanentObjectId>00000000-0000-4000-8000-000000000001</cf:permanentObjectId>
  <cf:materialsOrItemsVerificationInfoList>
    <cf:materialsOrItemsVerificationInfoListItem>
      <cf:materialOrItemVerificationInfoSignedPart id="_00000000-0000-4000-8000-000000000201">
        <cf:materialOrItemVerificationJournalRecordId>00000000-0000-4000-8000-000000000030</cf:materialOrItemVerificationJournalRecordId>
        <cf:deliveryDate>2026-07-28</cf:deliveryDate>
        <cf:supplier>
          <cf:organizationName>ООО «Поставщик-Пример»</cf:organizationName>
        </cf:supplier>
        <cf:materialOrItemName>Арматура А500С ⌀12</cf:materialOrItemName>
        <cf:qualityApproveDocuments>
          <cf:untypedQualityApproveDocumentsList>
            <cf:untypedQualityApproveDocumentsListItem>
              <ct:name>Сертификат качества</ct:name>
              <ct:number>4412</ct:number>
              <ct:date>2026-07-20</ct:date>
              <ct:attachedDocuments>
                <ct:fileWithInternalSignature>
                  <ct:file>
                    <ct:id>00000000-0000-4000-8000-000000000202</ct:id>
                    <ct:name>sertifikat-4412.pdf</ct:name>
                  </ct:file>
                </ct:fileWithInternalSignature>
              </ct:attachedDocuments>
            </cf:untypedQualityApproveDocumentsListItem>
          </cf:untypedQualityApproveDocumentsList>
        </cf:qualityApproveDocuments>
        <cf:materialOrItemAdditionalInfo>
          <cf:batchNumber>П-7</cf:batchNumber>
          <cf:amount>
            <cf:unit>т</cf:unit>
            <cf:value>8.6</cf:value>
          </cf:amount>
        </cf:materialOrItemAdditionalInfo>
        <cf:qualityConclusion>Соответствует требованиям проекта</cf:qualityConclusion>
      </cf:materialOrItemVerificationInfoSignedPart>
      <cf:signature>
        <!-- … sg:Signature: содержимое электронной подписи -->
        <ct:personId>00000000-0000-4000-8000-000000000007</ct:personId>
      </cf:signature>
    </cf:materialsOrItemsVerificationInfoListItem>
  </cf:materialsOrItemsVerificationInfoList>
</cf:incomingMaterialsControlInfo>
`),
    errors: [
      {
        kind: 'Неверный формат значения',
        message:
          "Element '{http://sk/IncomingMaterialsControlInfo.xsd}value': '8,6' is not a valid value of the atomic type '{http://types/BaseTypes.xsd}positiveDecimals'.",
        cause:
          'Количество записано с запятой. Тип positiveDecimals — десятичное число больше нуля, разделитель — точка.',
        fix: 'Заменить запятую на точку: 8.6. Ноль в количестве схема тоже не принимает.',
      },
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://sk/IncomingMaterialsControlInfo.xsd}untypedQualityApproveDocumentsListItem': Missing child element(s). Expected is one of ( {http://types/CommonTypes.xsd}beginingDate, {http://types/CommonTypes.xsd}expirationDate, {http://types/CommonTypes.xsd}attachedDocuments ).",
        cause:
          'У документа о качестве указаны наименование, номер и дата, но нет прикреплённого файла. Из трёх названных элементов обязателен только attachedDocuments.',
        fix: 'Добавить attachedDocuments с идентификатором и именем файла документа о качестве.',
      },
      {
        kind: 'Нет обязательного элемента',
        message:
          "Element '{http://sk/IncomingMaterialsControlInfo.xsd}materialOrItemAdditionalInfo': Missing child element(s). Expected is ( {http://sk/IncomingMaterialsControlInfo.xsd}amount ).",
        cause:
          'В сведениях о материале указаны партия или масса, но нет количества. Из всего блока обязательно только amount.',
        fix: 'Передать amount: единицу измерения unit и значение value.',
      },
      {
        kind: 'Файл проверен не по своей схеме',
        message:
          "Element '{http://sk/IncomingMaterialsControlInfo.xsd}incomingMaterialsControlInfo': No matching global declaration available for the validation root.",
        cause:
          'Файл сведений о входном контроле проверили по схеме журнала. У трёх файлов комплекта разные корневые элементы и разные схемы.',
        fix: 'Проверять каждый файл по схеме с его корневым элементом: журнал, сведения о входном контроле и общие данные — по отдельности.',
      },
    ],
    faq: [
      {
        q: 'Сколько файлов в комплекте журнала входного контроля?',
        a: 'Три: журнал с титулом и списком идентификаторов записей, сведения о входном контроле материалов и общие данные с представителями, ответственными за контроль. «Комплид» выгружает комплект одним ZIP-архивом.',
      },
      {
        q: 'Есть ли у схемы журнала входного контроля номер версии?',
        a: 'В трёх файлах схем комплекта, с которым работает «Комплид», атрибут version у элемента xs:schema не указан. В самом XML обязателен атрибут schemaVersion со значением draft.1.',
      },
      {
        q: 'Как запись журнала связана с актом?',
        a: 'Идентификатором записи materialOrItemVerificationJournalRecordId. В актах у каждого материала обязателен элемент incomingMaterialControlJournalRecordId — в него и записывается этот идентификатор. Проверка по схеме смотрит только на формат: совпадение значений между файлами она не проверяет.',
      },
      {
        q: 'Что обязательно в записи о материале?',
        a: 'Идентификатор записи, дата поступления, наименование поставщика, наименование материала, документы о качестве с прикреплёнными файлами, количество с единицей измерения, заключение о качестве и подпись. Транспорт, упаковка, масса, номер партии, место и дата отбора проб — необязательные элементы.',
      },
      {
        q: 'В каких единицах указывать количество?',
        a: 'По пояснению в схеме единица измерения указывается по колонке «Наименование единицы измерения» классификатора ОКЕИ. Значение — число больше нуля с точкой в качестве разделителя.',
      },
    ],
    related: [
      { label: 'Бланк журнала входного контроля', href: '/shablony/zhurnal-vhodnogo-kontrolya' },
      { label: 'Что такое строительный контроль', href: '/glossariy/stroitelnyj-kontrol' },
      { label: 'Исполнительная документация для инженера ПТО', href: '/pto' },
    ],
  },
];

/** Схема по слагу. */
export function getXsdSchema(slug: string): XsdSchema | undefined {
  return XSD_SCHEMAS.find((s) => s.slug === slug);
}
