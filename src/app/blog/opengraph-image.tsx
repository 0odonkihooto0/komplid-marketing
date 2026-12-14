import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Блог «Комплид»';

export default function Image() {
  return renderOgImage({
    section: 'Блог',
    title: 'Разборы исполнительной документации, смет и журналов работ',
    note: 'Шаблоны, инструкции, нормативы',
  });
}
