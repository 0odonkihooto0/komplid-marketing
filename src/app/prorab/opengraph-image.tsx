import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Прораб-Журнал — общий журнал работ с телефона';

export default function Image() {
  return renderOgImage({
    section: 'Прорабу',
    title: 'Прораб-Журнал: смена записывается с телефона',
    note: 'Работает без связи на объекте',
  });
}
