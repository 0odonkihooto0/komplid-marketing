import { getAllBlogPosts } from '@/content-loader/blog';
import { renderRss } from '@/lib/rss';

// Лента собирается на сборке вместе со статьями: новая статья — новый выкат
export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const posts = await getAllBlogPosts();
  return new Response(renderRss(posts), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
