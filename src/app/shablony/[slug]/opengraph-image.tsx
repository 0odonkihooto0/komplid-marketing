import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { getAllTemplates, getTemplateBySlug } from '@/content-loader/shablony';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Шаблон документа — «Комплид»';

export async function generateStaticParams() {
  const templates = await getAllTemplates();
  return templates.map((template) => ({ slug: template.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = await getTemplateBySlug(slug);
  return renderOgImage({
    section: 'Шаблон документа',
    title: template?.title ?? 'Шаблон документа для стройки',
    note: template
      ? [`.${template.format}`, template.regulation].filter(Boolean).join(' · ')
      : 'Бесплатно, в формате Word',
  });
}
