import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { DESK, SECTIONS } from './data';
import { OBJECT_MODULES, ORG_MODULES } from '../home-data';
import { TARIFFS, PROFI_ROLES, PROFI_NOTE } from '../audience-data';
import { MODULES_COUNT, NORMATIV_COUNT } from '../proof-data';
import { CALCULATORS } from '../calculators-data';
import { DOC_FORMS } from '../formy-data';
import { PRELAUNCH_WORDS } from '../claims/prelaunch-words';
import { GLOSSARY_TERMS } from '../glossariy-data';
import { XSD_SCHEMAS } from '../isup-data';

const ROOT = process.cwd();
const mdxSlugs = (dir: string) =>
  readdirSync(path.join(ROOT, 'content', dir))
    .filter((f) => f.endsWith('.mdx') && !f.startsWith('_'))
    .map((f) => f.replace(/\.mdx$/, ''));
const registry = JSON.parse(readFileSync(path.join(ROOT, 'content/normativ/registry.json'), 'utf8')) as Record<string, { slug: string }>;
const money = (text: string) => Number(text.replace(/\s/g, ''));

describe('макет приложения на первом экране', () => {
  it('в меню 17 модулей объекта — под теми же номерами, что в составе модулей', () => {
    expect(DESK.modules.map((m) => m.id)).toEqual(OBJECT_MODULES.map((m) => m.no));
  });

  it('этапов пять, у каждого свой лист в стопке и существующие модули', () => {
    const ids = new Set(DESK.modules.map((m) => m.id));
    expect(DESK.stages).toHaveLength(5);
    expect(DESK.sheets).toHaveLength(DESK.stages.length);
    for (const stage of DESK.stages) {
      expect(ids.has(stage.screen), `${stage.name}: экран ${stage.screen}`).toBe(true);
      for (const id of stage.modules) expect(ids.has(id), `${stage.name}: модуль ${id}`).toBe(true);
    }
  });
});

describe('запись смены', () => {
  const { record } = DESK;

  it('плитка есть у каждого модуля, шагов четыре', () => {
    expect(Object.keys(record.tiles).sort()).toEqual(DESK.modules.map((m) => m.id).sort());
    expect(record.steps).toHaveLength(4);
  });

  it('запись задевает только то, что связано в приложении', () => {
    // Сами меняются журнал (05), график (11), фото (06) и обзор с уведомлением (01);
    // стройконтроль (14) и акт (02) — по нажатию. Склад, снабжение, договоры, сметы
    // и отчёты от записи не меняются (docs/memory/home-hero.md) — показывать это нельзя.
    expect(new Set(record.updates.map((u) => u.module))).toEqual(new Set(['05', '11', '06', '01', '14', '02']));
    expect(record.updates.filter((u) => u.step === 1).map((u) => u.module).sort()).toEqual(['01', '05', '06', '11']);
    for (const u of record.updates) expect(u.step).toBeGreaterThanOrEqual(1);
  });
});

describe('окно компании', () => {
  it('семь общих разделов — как в меню приложения, и стартовый среди них', () => {
    expect(SECTIONS.org.modules.map((m) => m.name)).toEqual(ORG_MODULES.map((m) => m.name));
    expect(SECTIONS.org.modules.some((m) => m.id === SECTIONS.org.start)).toBe(true);
  });
});

describe('акт и роли', () => {
  const { act, roles } = SECTIONS.people;

  it('в акте пять строк подписей — как в форме приказа 344/пр, и одна помеха', () => {
    const form = DOC_FORMS.find((f) => f.slug === 'aosr');
    expect(act.signers).toHaveLength(form?.signers.length ?? 0);
    expect(act.signers).toHaveLength(5);
    expect(act.signers.filter((s) => s.gap)).toHaveLength(1);
    expect(act.steps).toHaveLength(4);
  });

  it('ролей двенадцать: десять штатных и две внешние — как в приложении', () => {
    // WORKSPACE_ROLE_LABELS приложения, сверено 28.12.2026 (docs/memory/roles-reality.md)
    expect(roles.staff).toHaveLength(10);
    expect(roles.guests).toEqual(['Внешний участник', 'Заказчик']);
  });
});

describe('тарифы', () => {
  const { price } = SECTIONS;
  const byName = new Map(price.plans.map((p) => [p.name, p]));

  it('цены командных тарифов те же, что на странице тарифов', () => {
    for (const tariff of TARIFFS) {
      const plan = byName.get(tariff.name);
      expect(plan, tariff.name).toBeDefined();
      expect(plan?.price).toBe(tariff.price === 'по счёту' ? 0 : money(tariff.price));
    }
  });

  it('цена пакета специалиста та же, что у пакетов на странице тарифов', () => {
    for (const role of PROFI_ROLES) expect(byName.get('Базовый')?.price).toBe(money(role.price));
  });

  // Подбор на главной и карточки /pricing показывают одни лимиты: обещание
  // в шапке src/lib/audience-data.ts держится этими двумя проверками, а не только ценой
  it('лимиты командных тарифов те же, что в карточках на странице тарифов', () => {
    for (const tariff of TARIFFS) {
      const plan = byName.get(tariff.name);
      // «10 человек · 1 объект»; у безлимитного чисел в строке нет — в данных там нули
      const [people = 0, objects = 0] = tariff.tag.match(/\d+/g)?.map(Number) ?? [];
      expect(plan?.seats, `${tariff.name}: люди`).toBe(people);
      expect(plan?.objects, `${tariff.name}: объекты`).toBe(objects);
      if (plan?.price) {
        expect(tariff.items, `${tariff.name}: хранилище`).toContain(`Хранилище ${plan.storage}`);
        expect(tariff.items, `${tariff.name}: ассистент`).toContain(`Ассистент — ${plan.assistant} вопросов в месяц`);
      }
    }
  });

  it('лимиты пакетов специалиста те же, что в приписке на странице тарифов', () => {
    const basic = byName.get('Базовый');
    const pro = byName.get('Про');
    expect(basic?.objects).toBe(1);
    expect(PROFI_NOTE).toContain(`1 объект, ${basic?.storage}`);
    expect(PROFI_NOTE).toContain(`до ${pro?.objects} объектов и ${pro?.storage}`);
  });

  it('число модулей в тексте — из состава модулей', () => {
    expect(price.lead).toContain(String(MODULES_COUNT));
  });

  it('деления ползунков попадают в лимиты тарифов', () => {
    for (const plan of price.plans.filter((p) => p.seats > 0)) {
      expect(price.people, `${plan.name}: люди`).toContain(plan.seats);
      expect(price.objects, `${plan.name}: объекты`).toContain(plan.objects);
    }
  });
});

describe('полка открытых разделов', () => {
  const binder = (id: string) => SECTIONS.free.binders.find((b) => b.id === id);
  const sum = (groups?: [string, number][]) => (groups ?? []).reduce((total, [, n]) => total + n, 0);

  it('числа на папках сходятся с самими разделами', () => {
    expect(binder('normativ')?.count).toBe(NORMATIV_COUNT);
    expect(binder('kalkulyator')?.count).toBe(CALCULATORS.length);
    expect(binder('shablony')?.count).toBe(mdxSlugs('shablony').length);
    expect(binder('formy')?.count).toBe(DOC_FORMS.length);
    expect(binder('glossariy')?.count).toBe(GLOSSARY_TERMS.length);
    expect(binder('isup')?.count).toBe(XSD_SCHEMAS.length);
  });

  it('разбивка по группам даёт то же число', () => {
    expect(sum(binder('normativ')?.groups)).toBe(NORMATIV_COUNT);
    expect(sum(binder('kalkulyator')?.groups)).toBe(CALCULATORS.length);
  });

  it('все ссылки ведут на существующие страницы', () => {
    const known: Record<string, readonly string[]> = {
      kalkulyator: CALCULATORS.map((c) => c.slug),
      shablony: mdxSlugs('shablony'),
      formy: DOC_FORMS.map((f) => f.slug),
      glossariy: GLOSSARY_TERMS.map((t) => t.slug),
      isup: XSD_SCHEMAS.map((s) => s.slug),
      blog: mdxSlugs('blog'),
    };
    for (const b of SECTIONS.free.binders) {
      for (const [title, href] of b.items ?? []) {
        expect(href, title).toBe(`/${b.id}/${href.split('/').pop()}`);
        expect(known[b.id], `${b.id}: ${href}`).toContain(href.split('/').pop());
      }
    }
  });

  it('пример поиска и бегущая строка называют только своды правил из базы', () => {
    const slugs = new Set(Object.values(registry).map((e) => e.slug));
    const codes = new Set(Object.keys(registry));
    for (const [slug, code] of binder('normativ')?.docs ?? []) {
      expect(slugs.has(slug), slug).toBe(true);
      expect(codes.has(code), code).toBe(true);
    }
    for (const code of SECTIONS.free.ticker) expect(codes.has(code), code).toBe(true);
  });
});

/**
 * День запуска. waitlist.ts обещает: запуск — это NEXT_PUBLIC_WAITLIST_MODE=0 и пересборка,
 * без правки страниц. Поэтому текст, верный только до запуска, обязан иметь пару
 * «<ключ>Live» — её показывают после. Без пары главная и после запуска писала бы
 * «пока открыт не всем» и обещала пробный период «после запуска» (ревью 29.12.2026).
 */
describe('день запуска', () => {
  const PRELAUNCH = PRELAUNCH_WORDS;

  function check(node: unknown, trail: string): void {
    if (Array.isArray(node)) {
      node.forEach((item, i) => {
        if (typeof item === 'string') expect(PRELAUNCH.test(item), `${trail}[${i}]: тексту в списке пару не дать`).toBe(false);
        else check(item, `${trail}[${i}]`);
      });
      return;
    }
    if (!node || typeof node !== 'object') return;
    const fields = node as Record<string, unknown>;
    for (const [key, value] of Object.entries(fields)) {
      const where = `${trail}.${key}`;
      if (typeof value !== 'string') {
        check(value, where);
        continue;
      }
      if (key.endsWith('Live')) {
        expect(PRELAUNCH.test(value), `${where} — текст после запуска`).toBe(false);
      } else if (PRELAUNCH.test(value)) {
        expect(typeof fields[`${key}Live`], `${where}: нужен текст после запуска — ${key}Live`).toBe('string');
      }
    }
  }

  it('у каждого текста, верного только до запуска, есть пара на после', () => {
    check(DESK, 'desk');
    check(SECTIONS, 'sections');
  });

  it('пары есть там, где их ждут компоненты', () => {
    expect(SECTIONS.price.trialLive).toBeTruthy();
    expect(SECTIONS.fair.leadLive).toBeTruthy();
    expect(SECTIONS.free.leadLive).toBeTruthy();
  });
});
