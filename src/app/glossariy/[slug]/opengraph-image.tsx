import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import { GLOSSARY_TERMS, getGlossaryTerm } from '@/lib/glossariy-data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Термин исполнительной документации — «Комплид»';

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((term) => ({ slug: term.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  const title = term ? (term.abbr ? `${term.abbr} — ${term.term}` : term.term) : 'Термин стройки';
  return renderOgImage({
    section: 'Глоссарий',
    title,
    note: term?.source ?? 'Что значит и откуда взялось',
  });
}
