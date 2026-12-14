import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { getAllBlogPosts, getBlogPostBySlug } from '@/content-loader/blog';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Статья блога «Комплид»';

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

/**
 * Карточка статьи для ссылок — с заголовком статьи. Раньше картинкой служило фото
 * из frontmatter, а у статьи без фото картинки не было вовсе: блок openGraph
 * страницы без images отменяет картинку раздела. Карточка с заголовком к тому же
 * лучше читается в превью мессенджера, чем стоковое фото. Фото статьи осталось
 * на самой странице.
 */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  return renderOgImage({
    section: 'Блог',
    title: post?.title ?? 'Блог «Комплид»',
    note: post?.readingTime ? `${post.readingTime} мин чтения` : 'Исполнительная документация, сметы, журналы',
  });
}
