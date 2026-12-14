import { renderOgImage, OG_CONTENT_TYPE, OG_SIZE } from '@/lib/og/render';
import {
  CLAUSE_DOCS,
  SP_CLAUSES,
  clauseDocSlug,
  clauseUrlPart,
  getClauseByPath,
} from '@/lib/normativ-clauses';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Пункт свода правил своими словами — «Комплид»';

export function generateStaticParams() {
  return SP_CLAUSES.map((clause) => ({ doc: clauseDocSlug(clause), clause: clauseUrlPart(clause) }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ doc: string; clause: string }>;
}) {
  const { doc, clause } = await params;
  const item = getClauseByPath(doc, clause);
  const source = item ? CLAUSE_DOCS[item.docKey] : undefined;
  return renderOgImage({
    section: item && source ? `${source.label} · п. ${item.clause}` : 'Свод правил',
    title: item?.h1 ?? 'Пункт свода правил своими словами',
    note: 'Что требует пункт и как это оформить на объекте',
  });
}
