import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Сметчик-Студио — импорт смет и сравнение версий';

export default function Image() {
  return renderOgImage({
    section: 'Сметчику',
    title: 'Сметчик-Студио: две версии сметы сравниваются построчно',
    note: 'Импорт из Гранд-Сметы и РИК',
  });
}
