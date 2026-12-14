import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { CALCULATORS, getCalcBySlug } from '@/lib/calculators-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Строительный калькулятор — «Комплид»';

export function generateStaticParams() {
  return CALCULATORS.map((calc) => ({ slug: calc.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calc = getCalcBySlug(slug);
  return renderOgImage({
    section: 'Калькулятор',
    title: calc?.title ?? 'Строительный калькулятор онлайн',
    note: 'Считает сразу, без регистрации',
  });
}
