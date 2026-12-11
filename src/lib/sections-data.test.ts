import { describe, it, expect } from 'vitest';
import { DOC_FORMS, getDocForm, FORM_SECTIONS } from './formy-data';
import { GLOSSARY_TERMS, getGlossaryTerm, TERM_CATEGORIES } from './glossariy-data';
import {
  XSD_SCHEMAS,
  getXsdSchema,
  SCHEMA_GROUPS,
  ISUP_HUB_FAQ,
  MINSTROY_XML_KINDS,
  MINSTROY_XML_KIND_GROUPS,
} from './isup-data';
import { ROLE_SOLUTIONS, getRoleSolution } from './solutions-data';
import {
  SP_CLAUSES,
  CLAUSE_DOCS,
  getClause,
  getClauseByPath,
  clauseDocSlug,
  clauseUrlPart,
  clauseUrl,
} from './normativ-clauses';

/**
 * Данные разделов перенесены из прототипов скриптом, а перелинковка в них
 * задана слагами. Опечатка в слаге даёт ссылку в 404 — ровно то, на чём сайт
 * уже обжёгся со ссылками на несуществующий /demo. Поэтому связность
 * проверяется тестом, а не глазами.
 */

describe('формы ИД', () => {
  it('слаги уникальны', () => {
    const slugs = DOC_FORMS.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('связанные формы существуют', () => {
    for (const form of DOC_FORMS) {
      for (const slug of form.related) {
        expect(getDocForm(slug), `${form.slug} → ${slug}`).toBeDefined();
      }
    }
  });

  it('форма не ссылается сама на себя', () => {
    for (const form of DOC_FORMS) {
      expect(form.related).not.toContain(form.slug);
    }
  });

  it('раздел каждой формы есть в списке разделов', () => {
    for (const form of DOC_FORMS) {
      expect(FORM_SECTIONS, form.slug).toContain(form.section);
    }
  });

  it('у каждой формы есть подписанты, приложения и вопросы', () => {
    for (const form of DOC_FORMS) {
      expect(form.signers.length, form.slug).toBeGreaterThan(0);
      expect(form.appendices.length, form.slug).toBeGreaterThan(0);
      expect(form.faq.length, form.slug).toBeGreaterThan(0);
    }
  });
});

describe('глоссарий', () => {
  it('слаги уникальны', () => {
    const slugs = GLOSSARY_TERMS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('смежные термины существуют', () => {
    for (const term of GLOSSARY_TERMS) {
      for (const slug of term.related) {
        expect(getGlossaryTerm(slug), `${term.slug} → ${slug}`).toBeDefined();
      }
    }
  });

  it('раздел термина есть в списке разделов', () => {
    for (const term of GLOSSARY_TERMS) {
      expect(TERM_CATEGORIES, term.slug).toContain(term.category);
    }
  });

  it('ссылки в связях ведут на существующие разделы сайта', () => {
    // /otkazy и /kurs прототип упоминал, но таких разделов нет —
    // генератор данных их вычистил, проверяем что не вернулись.
    for (const term of GLOSSARY_TERMS) {
      for (const use of term.usage) {
        expect(use.url.startsWith('/'), `${term.slug}: ${use.url}`).toBe(true);
        expect(use.url).not.toMatch(/^\/(otkazy|kurs)/);
      }
    }
  });

  it('ссылки на нормативы используют полный слаг документа', () => {
    // Короткий вид /normativ/sp-48/... не отдаётся: слаги корпуса полные.
    for (const term of GLOSSARY_TERMS) {
      for (const use of term.usage) {
        if (use.url.startsWith('/normativ/')) {
          expect(use.url, term.slug).toMatch(/^\/normativ\/sp-\d+-\d+-\d+\//);
        }
      }
    }
  });
});

describe('схемы ИСУП', () => {
  it('слаги уникальны', () => {
    const slugs = XSD_SCHEMAS.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('группа схемы есть в списке групп', () => {
    for (const schema of XSD_SCHEMAS) {
      expect(SCHEMA_GROUPS, schema.slug).toContain(schema.group);
    }
  });

  it('у каждой схемы есть поля, фрагмент XML и разбор ошибок', () => {
    for (const schema of XSD_SCHEMAS) {
      expect(schema.fields.length, schema.slug).toBeGreaterThan(0);
      expect(schema.xml.length, schema.slug).toBeGreaterThan(0);
      expect(schema.errors.length, schema.slug).toBeGreaterThan(0);
    }
  });

  it('находится по слагу', () => {
    expect(getXsdSchema('aosr')).toBeDefined();
    expect(getXsdSchema('нет-такой')).toBeUndefined();
  });

  it('разобраны только схемы, которые есть среди XSD исполнительной документации', () => {
    // КС-2, КС-3 и «исполнительная съёмка» были страницами с выдуманными полями:
    // таких схем у Минстроя в составе ИД нет. Адреса перенаправлены в next.config.mjs.
    expect(XSD_SCHEMAS.map((s) => s.slug).sort()).toEqual(['aogroks', 'aook', 'aosr', 'aousito', 'ozhr', 'zhvk']);
    for (const gone of ['ks2', 'ks3', 'geo']) expect(getXsdSchema(gone), gone).toBeUndefined();
  });

  it('у схемы названы файл, корневой элемент и пространство имён', () => {
    for (const schema of XSD_SCHEMAS) {
      expect(schema.xsdFile, schema.slug).toMatch(/\.xsd$/);
      expect(schema.rootElement, schema.slug).toMatch(/^[A-Za-z]+$/);
      expect(schema.namespace, schema.slug).toMatch(/^http:\/\/.+\.xsd$/);
      // Фрагмент открывается корневым элементом одной из схем комплекта
      const roots = [schema.rootElement, ...(schema.parts ?? []).map((p) => p.root)];
      expect(roots.some((r) => schema.xml[0]?.text.startsWith(`<cf:${r} `)), schema.slug).toBe(true);
    }
  });

  it('заголовок и описание для поиска укладываются в 50 и 155 знаков', () => {
    for (const schema of XSD_SCHEMAS) {
      expect(schema.metaTitle.length, schema.metaTitle).toBeLessThanOrEqual(50);
      expect(schema.metaDescription.length, schema.metaDescription).toBeLessThanOrEqual(155);
    }
  });

  it('вопросов не меньше пяти — на хабе и на каждой странице схемы', () => {
    expect(ISUP_HUB_FAQ.length).toBeGreaterThanOrEqual(5);
    for (const schema of XSD_SCHEMAS) {
      expect(schema.faq.length, schema.slug).toBeGreaterThanOrEqual(5);
    }
  });

  it('связанные материалы ведут на существующие страницы', () => {
    for (const schema of XSD_SCHEMAS) {
      expect(schema.related.length, schema.slug).toBeGreaterThanOrEqual(3);
      for (const link of schema.related) {
        const [, section, target] = link.href.split('/');
        if (section === 'formy') expect(getDocForm(target ?? ''), link.href).toBeDefined();
        if (section === 'glossariy') expect(getGlossaryTerm(target ?? ''), link.href).toBeDefined();
        expect(link.href.startsWith('/'), link.href).toBe(true);
        expect(link.href, schema.slug).not.toMatch(/^\/isup\/(ks2|ks3|geo)/);
      }
    }
  });

  it('число видов документов складывается из проверенных частей', () => {
    // 5 актов освидетельствования + 15 актов испытаний + 7 видов иной ИД + 11 журналов
    const sum = MINSTROY_XML_KIND_GROUPS.reduce((acc, g) => acc + g.count, 0);
    expect(sum).toBe(MINSTROY_XML_KINDS);
    expect(MINSTROY_XML_KINDS).toBe(38);
  });
});

describe('ролевые решения', () => {
  it('четыре роли, слаги совпадают с адресами страниц', () => {
    expect(ROLE_SOLUTIONS).toHaveLength(4);
    for (const role of ROLE_SOLUTIONS) {
      expect(role.url).toBe(`/solutions/${role.id}`);
      expect(getRoleSolution(role.id)).toBeDefined();
    }
  });

  it('у каждой роли заполнены все блоки страницы', () => {
    for (const role of ROLE_SOLUTIONS) {
      expect(role.pains.length, role.id).toBeGreaterThan(0);
      expect(role.day.length, role.id).toBeGreaterThan(0);
      expect(role.modules.length, role.id).toBeGreaterThan(0);
      expect(role.compare.length, role.id).toBeGreaterThan(0);
      expect(role.faq.length, role.id).toBeGreaterThan(0);
    }
  });

  it('вторичная ссылка ведёт внутрь сайта', () => {
    for (const role of ROLE_SOLUTIONS) {
      expect(role.secondaryHref.startsWith('/'), role.id).toBe(true);
    }
  });
});

describe('пункты сводов правил', () => {
  it('идентификаторы уникальны', () => {
    const ids = SP_CLAUSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('адрес пункта двухсегментный и с полным слагом документа', () => {
    // Односегментный /normativ/<slug> обязан остаться за статикой корпуса
    // (CLAUDE.md §19 п.3): роут на два сегмента её не перехватывает.
    for (const clause of SP_CLAUSES) {
      expect(clauseUrl(clause), clause.id).toMatch(/^\/normativ\/sp-\d+-\d+-\d+\/p-[\d-]+$/);
    }
  });

  it('номер пункта переводится в адрес однозначно', () => {
    const clause = SP_CLAUSES.find((c) => c.clause === '6.13');
    expect(clause && clauseUrlPart(clause)).toBe('p-6-13');
  });

  it('пункт находится по адресу, из которого собран', () => {
    for (const clause of SP_CLAUSES) {
      const found = getClauseByPath(clauseDocSlug(clause), clauseUrlPart(clause));
      expect(found?.id, clause.id).toBe(clause.id);
    }
  });

  it('смежные пункты существуют', () => {
    for (const clause of SP_CLAUSES) {
      for (const id of clause.related) {
        expect(getClause(id), `${clause.id} → ${id}`).toBeDefined();
      }
    }
  });

  it('у каждого пункта известен свод правил', () => {
    for (const clause of SP_CLAUSES) {
      expect(CLAUSE_DOCS[clause.docKey], clause.id).toBeDefined();
    }
  });

  it('СП 70 помечен как отсутствующий в корпусе', () => {
    // Документа в корпусе нет, поэтому ссылки на его страницу быть не должно —
    // иначе хлебная крошка ведёт в 404.
    expect(CLAUSE_DOCS['sp-70']?.slug).toBeNull();
    expect(CLAUSE_DOCS['sp-48']?.slug).toBe('sp-48-13330-2019');
  });
});
