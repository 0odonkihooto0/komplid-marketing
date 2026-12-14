import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Формы исполнительной документации';

export default function Image() {
  return renderOgImage({
    section: 'Формы ИД',
    title: 'Формы исполнительной документации: кто подписывает и что прикладывать',
    note: 'По приказам Минстроя 344/пр и 1026/пр',
  });
}
