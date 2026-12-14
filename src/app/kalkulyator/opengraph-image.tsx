import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { CALCULATORS } from '@/lib/calculators-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Строительные калькуляторы онлайн';

export default function Image() {
  return renderOgImage({
    section: 'Калькуляторы',
    title: `Строительные калькуляторы онлайн — ${CALCULATORS.length} расчётов`,
    note: 'Материалы, нагрузки, сроки и деньги по договору',
  });
}
