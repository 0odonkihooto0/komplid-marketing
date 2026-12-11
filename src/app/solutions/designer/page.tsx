import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RoleSolutionPage } from '@/components/solutions/RoleSolutionPage';
import { getRoleSolution } from '@/lib/solutions-data';

const ROLE_ID = 'designer';

export const metadata: Metadata = {
  // absolute: марка стоит в начале заголовка, шаблон layout дописал бы её второй раз
  title: { absolute: '«Комплид» для проектировщика — авторский надзор по модели' },
  description:
    'Замечание авторского надзора ставится на элемент модели, а не описывается в письме. Коллизии, ответы подрядчика и журнал авторского надзора — в одном месте.',
  alternates: { canonical: 'https://komplid.ru/solutions/designer' },
};

export default function Page() {
  const role = getRoleSolution(ROLE_ID);
  if (!role) notFound();

  return <RoleSolutionPage role={role} />;
}
