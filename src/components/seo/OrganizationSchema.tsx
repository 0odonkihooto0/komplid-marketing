import { DEFAULT_AUTHOR, authorUrl } from '@/lib/authors';
import { TELEGRAM_URL } from '@/lib/company';
import { MODULES_LABEL } from '@/lib/proof-data';
import { JsonLd } from './JsonLd';

export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://komplid.ru/#organization',
    name: 'Комплид',
    // «Komplid Systems» убран: такого юрлица и бренда нет (BRAND_STRATEGY §4.3).
    // Латиница остаётся вторым именем: по ней ищут и на неё ведёт домен.
    alternateName: ['Komplid'],
    url: 'https://komplid.ru',
    logo: {
      '@type': 'ImageObject',
      url: 'https://komplid.ru/icons/logo-512.png',
      width: 512,
      height: 512,
    },
    description:
      `Платформа управления строительными проектами в России. ${MODULES_LABEL}: ИД, сметы, журналы, стройконтроль, ТИМ.`,
    foundingDate: '2026',
    // Основатель — тот же узел, что автор статей: @id совпадает со страницей /avtor/<slug>
    founder: {
      '@type': 'Person',
      '@id': `${authorUrl(DEFAULT_AUTHOR)}#person`,
      name: DEFAULT_AUTHOR.name,
      url: authorUrl(DEFAULT_AUTHOR),
    },
    // Город — тот же, что указан регионом сайта в Яндекс.Вебмастере: разметка,
    // страница контактов и панель должны говорить одно и то же, иначе регион
    // не подтверждается. areaServed отдельно: работаем онлайн по всей стране.
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'RU',
      addressLocality: 'Санкт-Петербург',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Россия',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@komplid.ru',
      contactType: 'customer support',
      availableLanguage: 'Russian',
    },
    // Только существующие профили. vc.ru/u/komplid не создан — ссылка на
    // несуществующий профиль в sameAs подрывает доверие к разметке у поисковиков.
    // Заводить профиль — пункт пре-лонча 0.8 в PROMOTION_STRATEGY.
    sameAs: [TELEGRAM_URL],
  };

  return <JsonLd data={data} />;
}
