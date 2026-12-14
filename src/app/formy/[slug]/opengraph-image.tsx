import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { DOC_FORMS, getDocForm } from '@/lib/formy-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Форма исполнительной документации — «Комплид»';

export function generateStaticParams() {
  return DOC_FORMS.map((form) => ({ slug: form.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const form = getDocForm(slug);
  return renderOgImage({
    section: form ? `Форма ИД · ${form.code}` : 'Форма ИД',
    title: form?.name ?? 'Форма исполнительной документации',
    note: 'Кто подписывает, что прикладывать, за что возвращают',
  });
}
