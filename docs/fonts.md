# Шрифты для страниц сводов правил (`public/fonts/`)

> Описание лежит в `docs/`, а не рядом с файлами: всё из `public/` отдаётся в сеть.

Шрифты бренда со своего домена для 349 страниц `/normativ/<slug>`. Эти страницы —
статические HTML из `public/normativ/` (генератор `mdTOhtmlBuild`, см.
`docs/normativ-razdel.md`), они не проходят через `next/font` и раньше шрифтов
не грузили вовсе. Подключение — решение владельца от 28.12.2026: шрифты отдаёт
сам сайт, сторонних запросов со страниц документов нет.

Остальной сайт подключает те же семейства через `next/font/google`
в `src/app/layout.tsx` — эта папка его не касается.

## Что здесь

Вариативные `woff2`, по файлу на семейство и подмножество символов:

| Семейство | Начертания в файле | Роль на странице | Файлы |
|---|---|---|---|
| Geologica | 500–700 | заголовки, слово «Комплид» | `geologica-{cyrillic,cyrillic-ext,latin,latin-ext}.woff2` |
| Onest | 400–600 | основной текст | `onest-{cyrillic,cyrillic-ext,latin,latin-ext}.woff2` |
| JetBrains Mono | 500–600 | номера пунктов, метки | `jetbrains-mono-{cyrillic,cyrillic-ext,latin,latin-ext}.woff2` |

Всего 12 файлов, 236 КБ. Браузер качает только те файлы, символы которых есть
на странице (`unicode-range` в `@font-face`), — обычно кириллицу и латиницу
двух-трёх семейств. Кириллица Onest и Geologica предзагружается (`rel="preload"`).

**Имена файлов — контракт.** Адреса `/fonts/<имя>.woff2` вписаны в каждую из 349
страниц. Переименовать или удалить файл — значит пересобрать и заново опубликовать
весь корпус, иначе страницы молча откатятся на системный шрифт.

## Лицензия

Все три семейства распространяются по **SIL Open Font License 1.1**
(<https://openfontlicense.org>): использовать, встраивать в сайт и раздавать можно,
продавать сами шрифты отдельно — нельзя. В метаданных каждого файла (таблица `name`)
есть уведомление об авторских правах и ссылка на лицензию; полного текста лицензии
в файлах нет — Google вырезает его при разбивке на подмножества.

| Семейство | Версия | Авторские права (из метаданных файла) |
|---|---|---|
| Geologica | 1.010 | Copyright 2020 The Geologica Project Authors (https://github.com/googlefonts/geologica) |
| Onest | 2.001 | Copyright 2021 The Onest Project Authors (https://github.com/simpals/onest) |
| JetBrains Mono | 2.211 | Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono) |

Страницы: <https://fonts.google.com/specimen/Geologica>,
<https://fonts.google.com/specimen/Onest>, <https://fonts.google.com/specimen/JetBrains+Mono>.

## Откуда взяты

Google Fonts, CSS API v2, 28.12.2026 (в адресах файлов на сервере Google —
`geologica/v5`, `onest/v11`, `jetbrainsmono/v24`).

```
https://fonts.googleapis.com/css2?family=Geologica:wght@500..700&family=Onest:wght@400..600&family=JetBrains+Mono:wght@500..600&display=swap
```

Ответ зависит от заголовка `User-Agent`: ссылки на `woff2` по подмножествам Google
отдаёт только современному браузеру.

## Как обновить

1. Запросить CSS по адресу выше с `User-Agent` актуального Chrome.
2. Из блоков `cyrillic`, `cyrillic-ext`, `latin`, `latin-ext` каждого семейства
   скачать файл по ссылке `src: url(...)` и положить сюда под прежним именем
   (`<семейство>-<подмножество>.woff2`, семейство строчными, пробел — дефис).
3. Сверить `unicode-range` и диапазон начертаний в ответе с таблицей
   `_FONT_SUBSETS` и `_FONTS` в `sp-builder/renderer.py` генератора. Совпадают —
   больше ничего не нужно: страницы подхватят новые файлы без пересборки.
   Изменились — поправить генератор, пересобрать корпус и опубликовать
   (`tools/publish.py --keep-dates`: смена шрифта — не правка текста документов).
4. Проверить страницу документа в браузере: `document.fonts` должен показать
   загруженные Onest и Geologica.

Другие начертания или подмножества (например, `greek` или `math` для формул
в тексте) добавляются так же: файл сюда, строка в `_FONT_SUBSETS`, пересборка.
Сейчас греческие буквы и знаки вроде «≤» в тексте документов берутся
из системного шрифта.
