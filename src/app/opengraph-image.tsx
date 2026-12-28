import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { HOME_COPY } from '@/lib/home/data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Комплид — вся стройка на одном столе: система управления строительством';

/**
 * Картинка по умолчанию — для главной и всех страниц, у которых нет своей.
 * Заголовок тот же, что на первом экране: ссылка в чате и страница за ней
 * обещают одно и то же.
 */
export default function Image() {
  return renderOgImage({
    section: 'Система управления строительством',
    title: HOME_COPY.title,
    note: 'Смета, график, журнал, акты и деньги — в одном окне',
  });
}
