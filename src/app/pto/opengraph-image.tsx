import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'ИД-Мастер — исполнительная документация для инженера ПТО';

export default function Image() {
  return renderOgImage({
    section: 'Инженеру ПТО',
    title: 'ИД-Мастер: акты скрытых работ из записей общего журнала',
    note: 'АОСР, реестры, КС-2 и XML по схемам Минстроя',
  });
}
