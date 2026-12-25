import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllBlogPosts } from '@/content-loader/blog';
import { AuthorMonogram } from '@/components/blog/AuthorCard';
import { AuthorPostList } from '@/components/blog/AuthorPostList';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { JsonLd } from '@/components/seo/JsonLd';
import { AUTHORS, authorPersonNode, authorUrl, findAuthor, getAuthorBySlug } from '@/lib/authors';
import { seoDescription } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** «Основатель «Комплид»» → «основатель «Комплид»»: строчная только первая буква, марка цела. */
function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

// Авторов знаем заранее — неизвестный слаг отдаёт 404, а не пустую страницу
export const dynamicParams = false;

export function generateStaticParams() {
  return AUTHORS.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};

  return {
    // absolute: марка уже стоит в должности, шаблон layout дописал бы её второй раз
    title: { absolute: `${author.name} — ${lowerFirst(author.role)}, автор статей` },
    description: seoDescription(
      `${author.name} — ${lowerFirst(author.role)}. ${author.experience}. Пишет о том, как вести исполнительную документацию, журналы работ, КС-2 и КС-3.`,
    ),
    alternates: { canonical: authorUrl(author) },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const posts = (await getAllBlogPosts()).filter((post) => findAuthor(post.author) === author);
  const url = authorUrl(author);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru' },
          { name: 'Блог', url: 'https://komplid.ru/blog' },
          { name: author.name, url },
        ]}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url,
          inLanguage: 'ru',
          mainEntity: {
            ...authorPersonNode(author),
            description: author.bio[0],
            knowsAbout: author.topics,
          },
        }}
      />

      <article className="section">
        <div className="wrap max-w-3xl">
          <header className="mb-10 flex items-center gap-5">
            <AuthorMonogram initials={author.initials} size={76} />
            <div className="min-w-0">
              <span className="eyebrow">Автор</span>
              <h1
                className="mt-2 text-[clamp(26px,6vw,36px)] font-semibold leading-tight"
                style={{ letterSpacing: '-0.025em', color: 'var(--ink)' }}
              >
                {author.name}
              </h1>
              <p className="mt-2 text-base" style={{ color: 'var(--ink-soft)' }}>
                {author.role} · {author.experience}
              </p>
            </div>
          </header>

          {author.bio.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              {paragraph}
            </p>
          ))}

          <h2 className="mb-3 mt-10 text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            О чём пишет {author.name}?
          </h2>
          <ul className="mb-2 flex flex-wrap gap-2">
            {author.topics.map((topic) => (
              <li
                key={topic}
                className="rounded px-3 py-1.5 text-sm"
                style={{ background: 'var(--bg-inset)', color: 'var(--ink-soft)' }}
              >
                {topic}
              </li>
            ))}
          </ul>

          <h2 className="mb-3 mt-10 text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Как готовятся материалы?
          </h2>
          <p className="mb-4 text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
            Каждая ссылка на норму в статье сверяется с текстом самого документа — приказа Минстроя,
            свода правил, кодекса. Своды правил открыты в{' '}
            <Link href="/normativ" style={{ color: 'var(--accent-strong)' }}>
              базе нормативов
            </Link>{' '}
            с постоянной ссылкой на каждый пункт. Что умеет сама программа, статьи описывают по
            работающему приложению: функции, которых пока нет, названы прямо.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Статьи {author.nameGenitive}
          </h2>
          <AuthorPostList posts={posts} />

          <p className="mt-10 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
            Вопрос по статье или неточность в тексте —{' '}
            <a href="mailto:hello@komplid.ru" style={{ color: 'var(--accent-strong)' }}>
              hello@komplid.ru
            </a>
            . О продукте — на странице{' '}
            <Link href="/company/about" style={{ color: 'var(--accent-strong)' }}>
              «О компании»
            </Link>
            .
          </p>
        </div>
      </article>

      <WaitlistSection source="author" />
    </>
  );
}
