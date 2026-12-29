'use client';

import { useWaitlistHref } from '@/lib/use-waitlist-href';
import { signupHref, WAITLIST_MODE } from '@/lib/waitlist';

const SIGNUP_HREF = signupHref('header');

interface Props {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Первичная кнопка в шапке и мобильном меню. Отдельный клиентский узел,
 * чтобы сама шапка осталась серверной: ей нужно знать только адрес формы,
 * который зависит от текущей страницы (см. useWaitlistHref).
 */
export function HeaderCta({ className, style }: Props) {
  const href = useWaitlistHref(SIGNUP_HREF);

  return (
    <a href={href} className={className} style={style} data-goal="cta_click" data-goal-source="header">
      {/* В шапке подпись короткая: рядом две группы ссылок, длинная не помещается на ноутбуке */}
      {WAITLIST_MODE ? 'Ранний доступ' : 'Попробовать'}
    </a>
  );
}
