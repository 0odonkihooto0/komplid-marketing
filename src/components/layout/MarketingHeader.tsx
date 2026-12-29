import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { MobileNav } from './MobileNav';
import { HeaderCta } from './HeaderCta';
import { BrandLogo } from './BrandLogo';
import { FREE_LINKS, PRODUCT_LINKS } from './nav-links';
import { company } from '@/lib/company';
import { WAITLIST_MODE } from '@/lib/waitlist';

export function MarketingHeader() {
  return (
    // data-live — шапка после запуска: в ней на кнопку больше («Войти»), ссылки стоят плотнее (globals.css)
    <header className="nav-bar" data-live={WAITLIST_MODE ? undefined : ''}>
      <div className="nav-inner">
        <Link href="/" className="brand-link">
          <BrandLogo />
        </Link>

        {/* Слева — продукт: разделы главной */}
        <nav className="nav-links" aria-label="Продукт">
          {PRODUCT_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Справа — открытое всем: нормативы, калькуляторы, шаблоны, блог */}
        <nav className="nav-free" aria-label="Открытые разделы">
          {FREE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={link.more ? 'nav-link nav-link--more' : 'nav-link nav-link--free'}>
              {link.label}
              {link.count !== undefined && <span className="nav-count">{link.count}</span>}
            </Link>
          ))}
        </nav>

        {/* Правая часть */}
        <div className="nav-right">
          {/* Почта — единственный публичный канал связи до запуска приложения.
              Прячется первой (ниже 1440px): две группы ссылок, тема и кнопка
              занимают всю ширину ноутбука. На узких экранах контакт есть
              в мобильном меню и в подвале. */}
          <a href={`mailto:${company.email}`} className="nav-contact">
            {company.email}
          </a>

          <div className="nav-desktop-only">
            <ThemeToggle />
          </div>

          {/* На пре-лонче «Войти» скрыт: app.komplid.ru закрыт, и кнопка вела бы
              в тупик из шапки каждой страницы. Вернётся сама, когда
              NEXT_PUBLIC_WAITLIST_MODE поставят в 0 — как и первичные CTA. */}
          {!WAITLIST_MODE && (
            <a href="https://app.komplid.ru/login" className="nav-desktop-only btn-ghost">
              Войти
            </a>
          )}

          <HeaderCta className="nav-desktop-only btn-accent btn-accent--sm" />

          <div className="nav-mobile-only">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
