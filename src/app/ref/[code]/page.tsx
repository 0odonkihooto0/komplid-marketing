import type { Metadata } from 'next';
import { Hero } from '@/components/blocks/Hero';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { validateRefCode } from '@/lib/referral';
import { primaryCtaHref, primaryCtaLabel, WAITLIST_MODE } from '@/lib/waitlist';
import { WaitlistSection } from '@/components/blocks/WaitlistSection';
import { MODULES_LABEL } from '@/lib/proof-data';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  return {
    title: 'Вы приглашены в Комплид',
    description: `Приглашение в ERP «Комплид». Активируйте код ${code} и получите скидку на первый месяц подписки.`,
    robots: { index: false, follow: false },
  };
}

export default async function ReferralPage({ params }: PageProps) {
  const { code } = await params;

  // Cookie устанавливается middleware.ts ДО рендера этой страницы.
  // Здесь — только валидация кода для персонализации контента.
  const info = await validateRefCode(code);

  const discount = info?.discount ?? 30;
  const eyebrow = `Реферальный код · ${code.toUpperCase()}`;

  const titleContent = info?.inviterName ? (
    <>
      Вас пригласил <em>{info.inviterName}</em>
      <br />в Комплид
    </>
  ) : (
    <>
      Вы приглашены в <em>Комплид</em>
    </>
  );

  // До запуска приложения регистрации нет, и обещать пробный период с оплатой
  // нельзя (CLAUDE.md §21): код запоминается в cookie и сработает при открытии.
  const subtitle = WAITLIST_MODE
    ? `Код сохранён — ${discount}% скидка закрепится за вами и применится при первой оплате, ` +
      `когда откроется доступ. Оставьте почту, чтобы мы написали в день запуска.`
    : `Активируйте код и получите ${discount}% скидку на первый месяц подписки. ` +
      `Попробуйте все ${MODULES_LABEL} 14 дней бесплатно — скидка применится автоматически при оплате.`;

  const signupUrl = primaryCtaHref(
    `https://app.komplid.ru/signup?ref=${encodeURIComponent(code)}&utm_source=referral`,
  );

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Главная', url: 'https://komplid.ru/' },
          { name: 'Приглашение', url: `https://komplid.ru/ref/${code}` },
        ]}
      />
      <Hero
        eyebrow={eyebrow}
        title={titleContent}
        subtitle={subtitle}
        primaryCta={{
          label: primaryCtaLabel('Зарегистрироваться со скидкой'),
          href: signupUrl,
        }}
        secondaryCta={{ label: 'Узнать больше о Комплид', href: '/' }}
        variant="compact"
      />

      <WaitlistSection source="ref" />
    </>
  );
}
