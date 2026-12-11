import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { getAllTemplates } from '@/content-loader/shablony';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Бесплатные шаблоны исполнительной документации';

/** Число шаблонов — из каталога, а не цифрой в тексте: каталог растёт. */
export default async function Image() {
  const templates = await getAllTemplates();
  return renderOgImage({
    section: 'Шаблоны документов',
    title: `Шаблоны актов и журналов для стройки — ${templates.length} бланков`,
    note: 'Бесплатно, в формате Word, по действующим формам',
  });
}
