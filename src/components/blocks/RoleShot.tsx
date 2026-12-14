import { readHomeShot } from '@/lib/public-image';
import { HeroShot, type ThemedShot } from '@/components/home/HeroShot';

interface RoleShotProps {
  /** Кадр в public/images/home: файлы `<имя>-light.png` и `<имя>-dark.png` */
  shot: string;
  alt: string;
  /** Рамка: окно браузера (веб) или корпус телефона */
  frame: 'browser' | 'phone';
  /** Строка адреса в рамке браузера */
  address?: string;
}

/**
 * Снимок приложения на первом экране посадочной — те же кадры, что на главной
 * (сняты со стенда scripts/capture-hero-shots.cjs, демо-объект «ЖК „Северный“»),
 * в теме сайта. Серверный компонент: размеры файла читаются с диска на сборке.
 */
export function RoleShot({ shot, alt, frame, address }: RoleShotProps) {
  const themed: ThemedShot = {
    light: readHomeShot(`${shot}-light`),
    dark: readHomeShot(`${shot}-dark`),
    alt,
  };

  if (frame === 'phone') {
    return (
      <div className="role-shot-phone">
        <div className="role-shot-phone__screen">
          <HeroShot shot={themed} sizes="(max-width: 980px) 300px, 280px" priority />
        </div>
      </div>
    );
  }

  return (
    <div className="browser-frame role-shot-web">
      <div className="browser-frame__bar">
        <span className="browser-frame__dot" />
        <span className="browser-frame__dot" />
        <span className="browser-frame__dot" />
        {address && <span className="browser-frame__url">{address}</span>}
      </div>
      <div className="role-shot-web__viewport">
        <HeroShot shot={themed} sizes="(max-width: 980px) 92vw, 560px" priority />
      </div>
    </div>
  );
}
