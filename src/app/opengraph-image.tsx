import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { HERO_COPY } from '@/lib/home-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Комплид — исполнительная документация из общего журнала работ';

/**
 * Картинка по умолчанию — для главной и всех страниц, у которых нет своей.
 * Заголовок тот же, что на первом экране: ссылка в чате и страница за ней
 * обещают одно и то же.
 */
export default function Image() {
  return renderOgImage({
    section: HERO_COPY.audience,
    title: HERO_COPY.title,
    note: 'Акты, журналы, КС-2 и XML по схемам Минстроя',
  });
}
