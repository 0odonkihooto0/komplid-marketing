import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RoleSolutionPage } from '@/components/solutions/RoleSolutionPage';
import { getRoleSolution } from '@/lib/solutions-data';

const ROLE_ID = 'general-contractor';

export const metadata: Metadata = {
  // absolute: марка стоит в начале заголовка, шаблон layout дописал бы её второй раз
  title: { absolute: '«Комплид» для генподрядчика — ИД субподряда в одном формате' },
  description:
    'Каждый субподрядчик ведёт журналы и акты в общей структуре объекта. Комплект ИД собирается по ходу работ, реестр актуален, маршруты согласования заданы.',
  alternates: { canonical: 'https://komplid.ru/solutions/general-contractor' },
};

export default function Page() {
  const role = getRoleSolution(ROLE_ID);
  if (!role) notFound();

  return <RoleSolutionPage role={role} />;
}
