import type { BlogPostFrontmatter } from '@/content-loader/blog';

/**
 * Лента RSS блога. Нужна агрегаторам, автопостингу в Telegram и Дзену:
 * без ленты каждую новую статью приходится разносить руками.
 */

const SITE = 'https://komplid.ru';

export const RSS_PATH = '/blog/rss.xml';
export const RSS_TITLE = 'Блог «Комплид»';

const XML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

/** Экранирует текст для XML: заголовки статей содержат кавычки и «№ 344/пр». */
export function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => XML_ESCAPES[char] ?? char);
}

/**
 * Дата в формате RFC 822, которого требует RSS 2.0.
 * Дата из frontmatter — без времени; считаем её полуднем по Москве, чтобы
 * в любом часовом поясе читателя она оставалась тем же календарным днём.
 */
export function rssDate(isoDate: string): string {
  const date = new Date(`${isoDate.slice(0, 10)}T12:00:00+03:00`);
  return Number.isNaN(date.getTime()) ? new Date(0).toUTCString() : date.toUTCString();
}

export function renderRss(posts: readonly BlogPostFrontmatter[]): string {
  const sorted = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  // Дата сборки ленты — дата самой свежей правки, а не момент сборки сайта:
  // иначе лента «обновлялась» бы при каждом выкате (то же правило, что у sitemap)
  const latest = sorted.reduce<string>(
    (max, post) => {
      const changed = post.modifiedAt ?? post.publishedAt;
      return changed > max ? changed : max;
    },
    sorted[0]?.publishedAt ?? '1970-01-01'
  );

  const items = sorted
    .map((post) => {
      const link = `${SITE}/blog/${post.slug}`;
      const categories = post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n');
      const image = post.image
        ? `\n      <enclosure url="${escapeXml(SITE + post.image)}" type="image/jpeg" length="0" />`
        : '';
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${rssDate(post.publishedAt)}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        categories + image,
        '    </item>',
      ]
        .filter((line) => line.trim().length > 0)
        .join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(RSS_TITLE)}</title>
    <link>${SITE}/blog</link>
    <description>Разборы исполнительной документации, смет и журналов работ: шаблоны, инструкции, нормативы.</description>
    <language>ru</language>
    <lastBuildDate>${rssDate(latest)}</lastBuildDate>
    <atom:link href="${SITE}${RSS_PATH}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}
