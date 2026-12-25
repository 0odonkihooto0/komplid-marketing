import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/private/'],
      },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'YandexGPT', allow: '/' },
    ],
    sitemap: 'https://komplid.ru/sitemap.xml',
    // Строки `Host` нет намеренно (снята 24.12.2026): Яндекс не учитывает её
    // с 2018 года — главное зеркало задаёт редирект, он у нас есть, — а Search
    // Console на каждом хосте показывал за неё предупреждение «правило не
    // учитывается Googlebot».
  };
}
