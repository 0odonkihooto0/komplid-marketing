import createMDX from '@next/mdx';

// Turbopack требует serializable-опции — плагины передаются в next-mdx-remote на уровне страниц
const withMDX = createMDX({});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  // Корпус СП — статические HTML в public/normativ/<slug>.html.
  // Чистый URL /normativ/<slug> — публичный контракт (canonical в каждом файле);
  // .html-вариант навсегда редиректится на чистый, чтобы не плодить дубли в SEO.
  async redirects() {
    return [
      // www → без www. Зеркало резолвится в тот же адрес, поэтому без этого
      // правила у сайта было бы два полностью рабочих адреса с одним контентом:
      // canonical и sitemap указывают на komplid.ru, а поисковик всё равно
      // вынужден склеивать зеркала сам. Правило стоит первым, чтобы запрос
      // с www уходил на канонический хост одним переходом, а не двумя.
      //
      // Работает только после того, как www.komplid.ru добавлен вторым доменом
      // приложения в App Platform: пока сертификат выписан на одно имя,
      // до HTTP-слоя дело не доходит — рукопожатие рвётся раньше.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.komplid.ru' }],
        destination: 'https://komplid.ru/:path*',
        permanent: true,
      },
      {
        source: '/normativ/:slug(sp-[a-z0-9-]+)\\.html',
        destination: '/normativ/:slug',
        permanent: true,
      },
      // В тексте политики (п. 12.3 исходного документа) фигурировал адрес
      // komplid.ru/privacy. Канонический адрес на сайте — /legal/privacy
      // (он же в футере, sitemap и чекбоксах форм), короткий ведёт на него.
      {
        source: '/privacy',
        destination: '/legal/privacy',
        permanent: true,
      },
      // До 11.12.2026 в разделе /isup были страницы «XSD-схем» КС-2, КС-3
      // и исполнительной съёмки с выдуманными полями. Среди XSD исполнительной
      // документации Минстроя таких схем нет, страницы удалены. Адреса успели
      // попасть в sitemap, поэтому ведут на хаб раздела, а не в 404.
      { source: '/isup/ks2', destination: '/isup', permanent: true },
      { source: '/isup/ks3', destination: '/isup', permanent: true },
      { source: '/isup/geo', destination: '/isup', permanent: true },
      // До 11.12.2026 разборы пунктов СП висели на чужих номерах: «п. 6.13 СП 48»
      // рассказывал о скрытых работах, а сам пункт 6.13 — о ППР в неполном объёме.
      // Разборы перенесены на пункты, где эти требования действительно стоят
      // (сверено с корпусом). Старые адреса были в sitemap и в ссылках сайта —
      // ведут на разбор той же темы, а не в 404.
      { source: '/normativ/sp-48-13330-2019/p-6-13', destination: '/normativ/sp-48-13330-2019/p-8-3-1', permanent: true },
      { source: '/normativ/sp-48-13330-2019/p-6-14', destination: '/normativ/sp-48-13330-2019/p-9-26', permanent: true },
      { source: '/normativ/sp-48-13330-2019/p-7-6', destination: '/normativ/sp-48-13330-2019/p-9-17', permanent: true },
      { source: '/normativ/sp-45-13330-2017/p-6-4', destination: '/normativ/sp-45-13330-2017/p-11-13', permanent: true },
      { source: '/normativ/sp-126-13330-2017/p-5-12', destination: '/normativ/sp-126-13330-2017/p-4-14', permanent: true },
      // СП 70.13330.2012 в корпусе нет, а номера не подтвердились: 5.18 в нём —
      // заголовок подраздела о приёмке конструкций, пункта 5.25 нет вовсе.
      // Темы перенесены в СП 435.1325800.2018, который есть в корпусе.
      { source: '/normativ/sp-70-13330-2012/p-5-18', destination: '/normativ/sp-435-1325800-2018/p-14-5-8', permanent: true },
      { source: '/normativ/sp-70-13330-2012/p-5-25', destination: '/normativ/sp-435-1325800-2018/p-10-13', permanent: true },
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        // afterFiles: хаб /normativ (роут) и /normativ/img/* (файлы) в маску
        // не попадают и обслуживаются до этого правила
        {
          source: '/normativ/:slug(sp-[a-z0-9-]+)',
          destination: '/normativ/:slug.html',
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // HSTS. На собственном VDS его ставил бы nginx, но основной хостинг —
          // App Platform, и там веб-сервер платформы этого заголовка не добавляет:
          // проверено на живом домене после первого выката. Без него первый заход
          // по http остаётся перехватываемым, несмотря на 308 редирект, — а сайт
          // принимает персональные данные через форму.
          //
          // includeSubDomains намеренно нет: заголовок обяжет каждый поддомен
          // иметь валидный TLS, а www.komplid.ru до выпуска своего сертификата
          // его не имеет — и app.komplid.ru ещё не поднят.
          // preload тоже нет — это односторонняя дверь: попадание в список
          // браузеров откатывается месяцами.
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
      {
        // Шрифты страниц сводов правил (docs/fonts.md). Next отдаёт public/ с max-age=0,
        // и шрифт перепроверялся бы на каждом заходе. Месяц, а не «навсегда»: имена файлов
        // постоянные (они вписаны в 349 страниц), так что обновлённый файл должен дойти.
        source: '/fonts/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default withMDX(nextConfig);
