/**
 * Типы данных главной. Сами данные — JSON рядом (desk-data.json, sections-data.json):
 * их читает сайт, и из них же собираются файлы эталона дизайна
 * (scripts/build-reference-data.mjs), поэтому формат обязан оставаться чистым JSON.
 */

/** Оттенок плашки: готово, внимание, плохо или нейтральный */
export type Tone = 'ok' | 'w' | 'bad' | '';
/** Ячейка таблицы: текст или плашка */
export type Cell = string | [Tone, string];

export interface Decision {
  date: string;
  title: string;
  note: string;
  action: string;
  late?: boolean;
  /** Подпись кнопки после нажатия; нет — кнопка в макете ничего не делает */
  done?: string;
}

export interface GanttRow {
  name: string;
  volume: string;
  start: number;
  length: number;
  done: number;
  late?: boolean;
}

/** Карточка объекта в портфеле: отставание и три полоски */
export interface SiteCard {
  name: string;
  sub: string;
  state: [Tone, string];
  bars: [string, number][];
  tags: string[];
}

/** Экран модуля в макете окна приложения */
export interface AppModule {
  id: string;
  name: string;
  badge?: string;
  title?: string;
  sub?: string;
  tabs?: string[];
  activeTab?: number;
  kpi?: [string, string, string][];
  columns?: string[];
  rows?: Cell[][];
  /** Первая строка таблицы — только что появившаяся запись */
  fresh?: boolean;
  listTitle?: string;
  decisions?: Decision[];
  photos?: [string, string][];
  messages?: [string, string, boolean?][];
  gantt?: GanttRow[];
  sites?: SiteCard[];
  /** Контур значка для эталона; сайт берёт значки из lucide-react по id */
  icon?: string;
}

export interface Stage {
  name: string;
  sub: string;
  title: string;
  text: string;
  /** id модулей, которые работают на этом этапе */
  modules: string[];
  /** id модуля, открытого в мониторе */
  screen: string;
}

export interface Sheet {
  title: string;
  sub: string;
  rows?: [string, string, boolean?][];
  fields?: [string, string][];
  stamp?: string[];
  round?: string;
  kit?: boolean;
}

export interface RecordTile {
  wide?: boolean;
  value?: string;
  label: string;
  text?: string;
  bar?: number[];
  after?: Partial<Omit<RecordTile, 'after'>>;
}

export interface RecordUpdate {
  module: string;
  step: number;
  kind: string;
  tone?: Tone;
  chip?: string;
  title: string;
  text: string;
  row?: Cell[];
}

export interface DeskData {
  object: string;
  today: string;
  modules: AppModule[];
  stages: Stage[];
  sheets: Sheet[];
  handover: { today: string; kpi: [string, string, string][]; rows: Cell[][] };
  phone: { title: string; fields: string[]; button: string };
  record: {
    before: Record<string, string>;
    form: [string, string][];
    steps: { button: string; say: string }[];
    tiles: Record<string, RecordTile>;
    updates: RecordUpdate[];
  };
}

export interface Signer {
  role: string;
  who: string;
  guest?: boolean;
  confirms: string;
  from: string;
  need: string;
  signed?: string;
  /** Подпись не нужна в этом примере — текст вместо печати */
  skip?: string;
  /** Чего не хватает до отправки и чем это закрыли */
  gap?: string;
  fix?: string;
}

export interface Plan {
  id: string;
  name: string;
  who: string;
  /** 0 — без ограничений */
  seats: number;
  objects: number;
  storage: string;
  assistant: string;
  /** Рублей в месяц; 0 — по счёту */
  price: number;
  extra?: string;
  soon?: string;
}

export interface Binder {
  id: string;
  label: string;
  count: number;
  /** Формы слова под число: «свод правил», «свода правил», «сводов правил» */
  unit: [string, string, string];
  color: string;
  height: number;
  text: string;
  search?: string;
  /** Пример для эталона; сайт ищет по всем документам базы */
  docs?: [string, string, string][];
  items?: [string, string, string][];
  groups?: [string, number][];
  href: string;
  more: string;
}

export interface SectionsData {
  org: { title: string; lead: string; note: string; crumb: string; today: string; start: string; modules: AppModule[] };
  people: {
    title: string;
    lead: string;
    act: { name: string; sub: string; waiting: string; signers: Signer[]; steps: { button: string; say: string }[] };
    roles: { title: string; text: string; staff: string[]; guests: string[]; legend: [string, string] };
    facts: [string, string][];
  };
  price: {
    title: string;
    lead: string;
    /** Деления ползунков; 0 — «больше, чем в старшем тарифе» */
    people: number[];
    objects: number[];
    start: { people: number; objects: number };
    guests: string;
    plans: Plan[];
    yearOff: number;
    /** Подпись под кнопкой до запуска и после него (NEXT_PUBLIC_WAITLIST_MODE=0) */
    trial: string;
    trialLive: string;
    solo: { text: string; links: [string, string][] };
    notes: string[];
  };
  /** leadLive — подводка после запуска: «открываем по очереди» тогда уже неправда */
  free: { title: string; lead: string; leadLive: string; binders: Binder[]; ticker: string[] };
  fair: {
    title: string;
    /** До запуска — «пока открыт не всем»; после него эта фраза неправда, идёт leadLive */
    lead: string;
    leadLive: string;
    now: { title: string; items: [string, string][] };
    soon: { title: string; items: [string, string][] };
    note: string;
  };
}
