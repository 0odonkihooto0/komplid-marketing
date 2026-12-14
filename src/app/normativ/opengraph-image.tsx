import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { getAllNormativDocs } from '@/lib/normativ-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'База сводов правил с поиском по тексту';

export default async function Image() {
  const docs = await getAllNormativDocs();
  return renderOgImage({
    section: 'Нормативная база',
    title: `${docs.length} сводов правил с поиском по тексту и ссылкой на каждый пункт`,
    note: 'Открыто без регистрации',
  });
}
