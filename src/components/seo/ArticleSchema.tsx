import { authorPersonNode, type Author } from '@/lib/authors';
import { JsonLd } from './JsonLd';

interface Props {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  modifiedAt?: string;
  authorName: string;
  /** Автор-человек из src/lib/authors.ts. Нет — в разметке автором остаётся организация */
  author?: Author;
}

export function ArticleSchema({
  title,
  description,
  url,
  imageUrl,
  publishedAt,
  modifiedAt,
  authorName,
  author,
}: Props) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished: publishedAt,
    dateModified: modifiedAt ?? publishedAt,
    inLanguage: 'ru',
    // Человек со страницей на сайте — сигнал экспертности; организация остаётся издателем
    author: author
      ? authorPersonNode(author)
      : {
          '@type': 'Organization',
          name: authorName,
        },
    publisher: {
      '@type': 'Organization',
      name: 'Комплид',
      logo: {
        '@type': 'ImageObject',
        url: 'https://komplid.ru/icons/logo-512.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  if (imageUrl) {
    data.image = [imageUrl];
  }

  return <JsonLd data={data} />;
}
