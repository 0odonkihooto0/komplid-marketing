import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { AUTHORS, getAuthorBySlug } from '@/lib/authors';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Автор блога «Комплид»';

export function generateStaticParams() {
  return AUTHORS.map((author) => ({ slug: author.slug }));
}

/** Карточка для ссылок на страницу автора: имя, должность и опыт. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  return renderOgImage({
    section: 'Автор',
    title: author?.name ?? 'Авторы «Комплид»',
    note: author ? `${author.role} · ${author.experience}` : 'Исполнительная документация, сметы, журналы',
  });
}
