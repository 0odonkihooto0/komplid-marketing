import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Глоссарий исполнительной документации';

export default function Image() {
  return renderOgImage({
    section: 'Глоссарий',
    title: 'Сокращения и термины исполнительной документации',
    note: 'АОСР, ОЖР, ИД, КС-2 — что значат и откуда взялись',
  });
}
