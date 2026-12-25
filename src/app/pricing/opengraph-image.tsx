import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Тарифы «Комплид»';

export default function Image() {
  return renderOgImage({
    section: 'Тарифы',
    title: 'Все модули открыты в любом платном тарифе',
    note: 'Специалисту — от 1 900 руб. в месяц, команде — от 12 000',
  });
}
