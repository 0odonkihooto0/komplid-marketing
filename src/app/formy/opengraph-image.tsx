import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { FORMS_HUB_NAME } from '@/lib/formy-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Формы исполнительной документации и учётные формы КС';

export default function Image() {
  return renderOgImage({
    section: FORMS_HUB_NAME,
    title: 'Формы исполнительной документации и КС: кто подписывает и что прикладывать',
    // В реестре не только формы из приказов 344/пр и 1026/пр: у журналов входного
    // контроля и бетонных работ основание — своды правил, у форм КС — Госкомстат
    note: 'По приказам Минстроя, сводам правил и формам Госкомстата',
  });
}
