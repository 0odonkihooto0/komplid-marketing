import Link from 'next/link';
import type { BlogPostFrontmatter } from '@/content-loader/blog';

/** Статьи автора списком: заголовок, дата и время чтения. */
export function AuthorPostList({ posts }: { posts: readonly BlogPostFrontmatter[] }) {
  return (
    <ul className="grid gap-4">
      {posts.map((post) => (
        <li key={post.slug} className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <Link
            href={`/blog/${post.slug}`}
            className="text-lg font-medium underline-offset-4 hover:underline"
            style={{ color: 'var(--ink)' }}
          >
            {post.title}
          </Link>
          <div className="mt-1 text-sm" style={{ color: 'var(--ink-mute)' }}>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            {post.readingTime ? ` · ${post.readingTime} мин чтения` : ''}
          </div>
        </li>
      ))}
    </ul>
  );
}
