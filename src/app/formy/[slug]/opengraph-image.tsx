import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { DEFAULT_FORM_KIND, DOC_FORMS, formKindLabel, getDocForm } from '@/lib/formy-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
// Подпись общая для всех картинок раздела, поэтому нейтральная: в реестре есть
// и формы КС, которые исполнительной документацией не являются
export const alt = 'Форма строительного документа — «Комплид»';

export function generateStaticParams() {
  return DOC_FORMS.map((form) => ({ slug: form.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const form = getDocForm(slug);
  return renderOgImage({
    // Вид документа берётся из данных формы: у КС-2, КС-3 и КС-6а — «Учётный документ»
    section: form ? `${formKindLabel(form)} · ${form.code}` : DEFAULT_FORM_KIND,
    title: form?.name ?? 'Форма документа',
    note: 'Кто подписывает, что прикладывать, за что возвращают',
  });
}
