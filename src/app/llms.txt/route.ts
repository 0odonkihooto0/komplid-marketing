import { getAllBlogPosts } from '@/content-loader/blog';
import { getAllTemplates } from '@/content-loader/shablony';
import { getAllNormativDocs } from '@/lib/normativ-data';
import { CALCULATORS } from '@/lib/calculators-data';
import { DOC_FORMS } from '@/lib/formy-data';
import { GLOSSARY_TERMS } from '@/lib/glossariy-data';
import { MINSTROY_XML } from '@/lib/proof-data';
import { withPlural } from '@/lib/plural';
import { WAITLIST_MODE } from '@/lib/waitlist';

/**
 * /llms.txt — краткая карта сайта для языковых моделей.
 *
 * Рычагом не является: по доступным данным крупные ассистенты файл не читают,
 * и на цитирование он не влияет. Сделан, потому что стоит час и вреда нет.
 * Содержимое собирается из тех же данных, что и страницы, — устареть не может.
 * Заявления о продукте — только проверенные (CLAUDE.md §21).
 */
export const dynamic = 'force-static';

const SITE = 'https://komplid.ru';

export async function GET(): Promise<Response> {
  const [posts, templates, normativ] = await Promise.all([
    getAllBlogPosts(),
    getAllTemplates(),
    getAllNormativDocs(),
  ]);

  const lines: string[] = [
    '# Комплид',
    '',
    '> «Комплид» (Komplid) — российская облачная система управления строительными проектами: исполнительная документация, общий журнал работ, сметы, КС-2 и КС-3, строительный контроль. Сайт komplid.ru — открытая база сводов правил, бесплатные шаблоны документов, калькуляторы и разборы для инженеров ПТО, прорабов и сметчиков.',
    '',
    WAITLIST_MODE
      ? 'Продукт в стадии закрытой беты: регистрация закрыта, на сайте принимаются заявки на ранний доступ.'
      : 'Регистрация открыта: https://app.komplid.ru/signup. Пробный период — 14 дней на платных тарифах.',
    '',
    '## Что умеет продукт',
    '',
    '- Запись смены с телефона одной формой; работает без связи на объекте, синхронизируется при появлении сети.',
    '- Акт освидетельствования скрытых работ (АОСР) создаётся из записи общего журнала работ по форме приказа Минстроя России от 16.05.2023 № 344/пр.',
    '- КС-2 формируется из подписанных актов и сметы, справка КС-3 — из КС-2.',
    `- XML по XSD-схемам Минстроя для ${MINSTROY_XML.total} видов исполнительной документации; пакет пользователь подаёт сам, прямой передачи в ИСУП нет.`,
    '- Простая электронная подпись с координатами и геозоной объекта. Квалифицированная подпись (УКЭП) и машиночитаемая доверенность пока не поддерживаются.',
    '- Данные хранятся в России.',
    '',
    '## Разделы сайта',
    '',
    `- [Нормативная база](${SITE}/normativ): ${withPlural(normativ.length, ['свод', 'свода', 'сводов'])} правил с поиском по тексту и постоянной ссылкой на каждый пункт, без регистрации.`,
    `- [Шаблоны документов](${SITE}/shablony): ${withPlural(templates.length, ['бесплатный бланк', 'бесплатных бланка', 'бесплатных бланков'])} актов и журналов.`,
    `- [Формы исполнительной документации](${SITE}/formy): ${withPlural(DOC_FORMS.length, ['форма', 'формы', 'форм'])} — кто подписывает, что прикладывать, за что возвращают.`,
    `- [Калькуляторы](${SITE}/kalkulyator): ${withPlural(CALCULATORS.length, ['расчёт', 'расчёта', 'расчётов'])} — материалы, нагрузки, сроки и деньги по договору.`,
    `- [Глоссарий](${SITE}/glossariy): ${withPlural(GLOSSARY_TERMS.length, ['термин', 'термина', 'терминов'])} исполнительной документации.`,
    `- [Схемы Минстроя](${SITE}/isup): как устроены XSD-схемы исполнительной документации.`,
    `- [Блог](${SITE}/blog): инструкции и разборы.`,
    `- [Тарифы](${SITE}/pricing): цены опубликованы, от 1 900 руб. в месяц специалисту.`,
    '',
    '## Статьи',
    '',
    ...posts.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.keyTakeaway}`),
    '',
    '## Шаблоны',
    '',
    ...templates.map((template) => `- [${template.title}](${SITE}/shablony/${template.slug})`),
    '',
    '## Контакты',
    '',
    '- hello@komplid.ru',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
