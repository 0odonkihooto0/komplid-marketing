import { describe, it, expect } from 'vitest';
import type { BlogPostFrontmatter } from '@/content-loader/blog';
import { escapeXml, renderRss, rssDate } from './rss';

function post(overrides: Partial<BlogPostFrontmatter>): BlogPostFrontmatter {
  return {
    title: 'Статья',
    description: 'Описание',
    slug: 'statya',
    publishedAt: '2026-05-01',
    author: 'Комплид',
    tags: ['ИД'],
    primaryQuestion: 'Вопрос?',
    keyTakeaway: 'Ответ.',
    ...overrides,
  };
}

describe('escapeXml', () => {
  it('экранирует знаки, которыми ломается разметка', () => {
    expect(escapeXml('АОСР & "КС-2" <по> 344/пр')).toBe('АОСР &amp; &quot;КС-2&quot; &lt;по&gt; 344/пр');
  });
});

describe('rssDate', () => {
  it('отдаёт дату в формате RFC 822 и не сдвигает календарный день', () => {
    expect(rssDate('2026-05-01')).toBe('Fri, 01 May 2026 09:00:00 GMT');
  });

  it('понимает дату со временем из frontmatter', () => {
    expect(rssDate('2026-05-01T23:59:00Z')).toBe('Fri, 01 May 2026 09:00:00 GMT');
  });

  it('не падает на мусоре', () => {
    expect(() => rssDate('когда-нибудь')).not.toThrow();
  });
});

describe('renderRss', () => {
  const xml = renderRss([
    post({ slug: 'staraya', title: 'Старая', publishedAt: '2026-04-01' }),
    post({ slug: 'novaya', title: 'Новая & «свежая»', publishedAt: '2026-06-01', image: '/images/blog/novaya.jpg' }),
    post({ slug: 'pravlenaya', title: 'Правленая', publishedAt: '2026-03-01', modifiedAt: '2026-08-20' }),
  ]);

  it('ставит свежие статьи первыми', () => {
    expect(xml.indexOf('/blog/novaya')).toBeLessThan(xml.indexOf('/blog/staraya'));
    expect(xml.indexOf('/blog/staraya')).toBeLessThan(xml.indexOf('/blog/pravlenaya'));
  });

  it('экранирует заголовки', () => {
    expect(xml).toContain('<title>Новая &amp; «свежая»</title>');
  });

  it('дата сборки ленты — дата последней правки, а не момент сборки сайта', () => {
    expect(xml).toContain(`<lastBuildDate>${rssDate('2026-08-20')}</lastBuildDate>`);
  });

  it('даёт абсолютные ссылки и картинку статьи', () => {
    expect(xml).toContain('<link>https://komplid.ru/blog/novaya</link>');
    expect(xml).toContain('url="https://komplid.ru/images/blog/novaya.jpg"');
  });

  it('пустой блог — валидная пустая лента', () => {
    const empty = renderRss([]);
    expect(empty).toContain('<channel>');
    expect(empty).not.toContain('<item>');
  });
});
