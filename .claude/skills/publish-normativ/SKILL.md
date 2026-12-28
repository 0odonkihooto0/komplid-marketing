---
name: publish-normativ
description: Обновить раздел /normativ на сайте — забрать пересобранный корпус СП из репозитория mdTOhtmlBuild и проверить результат. Использовать после правок корпуса или при жалобе на страницу норматива.
---

Страницы СП — статика в `public/normativ/`, генерируется репозиторием
**mdTOhtmlBuild** (`C:\HTMLartCopy`). Здесь их не правят: любая правка потеряется
при следующей публикации. Устройство раздела — `docs/normativ-razdel.md`.

## Жалоба на текст страницы норматива

Это дефект корпуса, а не сайта. Идти в `C:\HTMLartCopy`, скилл `/fix-glyphs`:
правило в `sp-builder/cleanup.py` → тест → пересборка → публикация сюда.

## Обновление корпуса

```bash
cd C:\HTMLartCopy
python sp-builder/build.py --all -i normative-md -o sp-html   # если ещё не собрано
python tools/publish.py --dest C:\komplid_marketing\komplid-marketing
# менялось только оформление страниц (шапка, стили, шрифты), а текст норм прежний:
# python tools/publish.py --dest C:\komplid_marketing\komplid-marketing --keep-dates
```

`publish.py` копирует изменившиеся HTML, зеркалит картинки, обновляет
`content/normativ/registry.json` и проверяет согласованность. Странице, у которой
изменился HTML, он ставит в реестре `modifiedAt` — по этой дате сайт отдаёт
`lastmod` в sitemap.

## Новые документы в корпусе

```bash
cd C:\HTMLartCopy
python tools/fetch_faufcc.py                 # сверка с реестром ФАУ ФЦС: чего нет в корпусе
python tools/fetch_faufcc.py --download      # докачать то, у чего в реестре есть файл
python tools/docling_rescan.py --new --threads 10 --small-first
# стейдж-сборка и гейт (docs/03-CORPUS-PIPELINE.md генератора), затем:
python sp-builder/build.py --scan && python sp-builder/build.py --all -i normative-md -o sp-html
python tools/publish.py --dest C:\komplid_marketing\komplid-marketing
```

После изменения состава корпуса здесь упадёт тест `src/lib/proof-data.test.ts`:
число сводов правил записано в `NORMATIV_COUNT` (`src/lib/proof-data.ts`) и стоит
в текстах главной, тарифов и раздела — поправить константу и те же числа в
`design/landing-reference.html`. Каких документов в источнике нет вовсе —
`docs/memory/normativ-source-faufcc.md`.

## Проверка

```bash
npx tsc --noEmit && npm test
npx next build          # только если изменился состав корпуса (хаб и sitemap читают реестр)
```

На поднятом сервере (`npx next start`, после добавления новых документов — перезапустить,
список файлов `public/` читается при старте):

- `/normativ` → 200, в каталоге все документы реестра;
- `/normativ/sp-48-13330-2019` → 200 (rewrite), `/normativ/sp-48-13330-2019.html` → 301;
- картинка `/normativ/img/sp-63-13330-2018/formula-1.png` → 200;
- `/sitemaps/normativ.xml` содержит хаб и по записи на документ (`/sitemap.xml` — индекс разделов).

## Коммит

Код и ассеты — **разными коммитами**: раздел весит ~388 МБ, смешанный коммит
невозможно ревьюить. Деплой (`./deploy.sh`) запускает пользователь; после
обновления корпуса он дольше обычного.
