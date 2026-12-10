# Распределение URL блога для сброса 02.12

Черновик от 17.11.2026. Данные — `content/blog-disposition.json` (354 URL), из него генерируются редиректы. Основа — приложение `content/recovery-strategy-2026-11-16.md`. 18.11 добавляется порог пересмотра (клики, показы, внешние ссылки, сессии не из поиска), 20.11 — твои решения. Сайт не менялся.

## Итог

| | Оставить | 301 | 404 | Решаешь 20.11 | Всего |
|---|---|---|---|---|---|
| Английские статьи | 14 | 35 | 21 | — | 70 |
| Переводы | — | 108 | 84 | 88 | 280 |
| `/xx/blog` (de, fr, es, it) | — | 4 → `/blog` | — | — | 4 |

Переводы получают 301 только туда, где есть страница на том же языке: перевод статьи, ушедшей на страницу инструмента, ведёт на локализованную страницу инструмента (`/de/csv-to-markdown`). Переводы сохраняемых статей и статей, влитых в сохраняемые, — твоё решение 20.11: 301 на английскую статью или 404.

## Английские статьи

| Статья | Решение | Куда | Что переносим | Когда кусок на месте |
|---|---|---|---|---|
| `code-blocks-in-markdown` | оставить, перепись 26.01 | — | правила ограждений и краевые случаи; исправить нумерацию (start=2) и подсветку | — |
| `commonmark-gfm-and-the-flavours` | оставить, перепись февр. | — | матрица 13 функций × 9 движков, probe-файл через каждый движок | — |
| `convert-confluence-page-to-markdown` | оставить, перепись 12.01 | — | таблица форматов экспорта, макросы, якоря; реальный экспорт пространства; исправить «один документ» и админа | — |
| `convert-google-docs-to-markdown` | оставить, перепись 12.01 | — | нативный экспорт, .docx и HTML: три выгрузки одного Doc | — |
| `front-matter-and-what-converters-do-with-it` | оставить, перепись февр. | — | судьба front matter по инструментам, ловушка `---`, Norway | — |
| `mammoth-js-and-docx-parsers` | оставить, перепись 12.01 | — | messages, numbering.xml, «какой пакет для чего»; свой конвертер на mammoth | — |
| `markdown-line-breaks-and-lists` | оставить, перепись февр. | — | переносы по рендерерам, отступы, tight/loose; вернуть справочный заголовок | — |
| `markdown-to-html-in-vs-code` | оставить, перепись 10.12 | — | стили превью ≠ экспорта, markdown.styles, tasks.json; реальные экспорты расширений | — |
| `markdown-to-plain-text` | оставить, перепись 26.01 | — | «почему регэксп неверен», таблица решений; выводы pandoc, strip-markdown, lynx | — |
| `markitdown-alternatives` | оставить, перепись февр. | — | таблица зависимостей, четыре причины; реальный прогон MarkItDown; исправить PDF | — |
| `pandoc-alternatives-for-markdown-to-html` | оставить, перепись 10.12 | — | спрос (347 показов, 10 кликов), «где Pandoc незаменим»; ~6 инструментов, реальный прогон; исправить «нет DOCX/EPUB» | — |
| `self-contained-html-explained` | оставить, перепись 26.01 | — | чек-лист «ничего не грузит», +33% base64, веб-шрифты; замеры экспорта | — |
| `turndown-and-html-to-markdown-libraries` | оставить, перепись 12.01 | — | addRule/keep/remove; свой конвертер на node-html-markdown | — |
| `what-is-pandoc` | оставить, перепись 26.01 | — | четыре команды, «когда избыточен», раздел markitdown vs pandoc | — |
| `best-html-to-markdown-converters` | 301 | /blog/turndown-and-html-to-markdown-libraries | извлечение и перевод, «что HTML не переживёт» | deploy-1 (kept article) |
| `best-markdown-to-html-converters` | 301 | /blog/pandoc-alternatives-for-markdown-to-html | критерии «фрагмент или документ» и санитизации | deploy-1 (kept article) |
| `choosing-a-markdown-to-html-converter` | 301 | /blog/pandoc-alternatives-for-markdown-to-html | тестовый документ и 7 проверок | deploy-1 (kept article) |
| `free-confluence-to-markdown-converter` | 301 | /blog/convert-confluence-page-to-markdown | Marketplace: «Free app» и «Try it free» | deploy-1 (kept article) |
| `markdown-footnotes-support` | 301 | /blog/commonmark-gfm-and-the-flavours | матрица поддержки сносок; исправить «сносок нет» | deploy-1 (kept article) |
| `markdown-from-notion-obsidian-and-confluence` | 301 | /blog/convert-confluence-page-to-markdown | чек-лист перед миграцией 1 000 страниц | deploy-1 (kept article) |
| `markdown-to-html-from-the-command-line` | 301 | /blog/pandoc-alternatives-for-markdown-to-html | «пять вещей, что ломаются в терминале» | deploy-1 (kept article) |
| `ten-markdown-converters-compared` | 301 | /blog/markitdown-alternatives | таблица «что не читает» | deploy-1 (kept article) |
| `ai-output-to-a-shareable-page` | 301 | /share-markdown | таблица вставки по назначениям, только перепроверенная | deploy-2 (TSX page) |
| `batch-convert-markdown-files` | 301 | /cli | «шесть вещей, что ломаются на папке»; исправить лимиты | deploy-2 (TSX page) |
| `best-csv-to-markdown-converters` | 301 | /csv-to-markdown | краевые случаи RFC 4180 | deploy-1 (guide) |
| `best-json-to-markdown-converters` | 301 | /json-to-markdown | правила форм JSON | deploy-1 (guide) |
| `best-word-to-markdown-converters` | 301 | /word-to-markdown | «что .docx несёт, а Markdown нет» | deploy-1 (guide) |
| `convert-csv-to-markdown-table` | 301 | /csv-to-markdown | таблица «симптом → причина» | deploy-1 (guide) |
| `convert-docx-to-markdown` | 301 | /word-to-markdown | где конвертация сбоит; исправить 10 MB → 50 MB и текстовые поля | deploy-1 (guide) |
| `convert-epub-to-markdown` | 301 | /epub-to-markdown | «четыре вещи, что ломаются» | deploy-1 (guide) |
| `convert-excel-to-markdown-table` | 301 | /excel-to-markdown | что Excel делает с CSV, объединённые ячейки | deploy-1 (guide) |
| `convert-html-to-markdown` | 301 | /html-to-markdown | «сначала вычистить обвязку», четыре сбоя | deploy-1 (guide) |
| `convert-json-to-markdown-table` | 301 | /json-to-markdown | таблица форм, jq-проверка ключей | deploy-1 (guide) |
| `convert-markdown-to-html-online` | 301 | / | — (утверждение «запросов нет» неверно, tally) | deploy-2 (TSX page) |
| `convert-notion-export-to-markdown` | 301 | /notion-to-markdown | 32-символьный id, карта id; исправить «один документ» | deploy-1 (guide) |
| `convert-obsidian-vault-to-markdown` | 301 | /obsidian-to-markdown | четыре конструкции Obsidian, дубли имён | deploy-1 (guide) |
| `convert-powerpoint-to-markdown` | 301 | /powerpoint-to-markdown | заметки, порядок sldIdLst, графики с xlsx | deploy-1 (guide) |
| `converting-documents-from-an-assistant` | 301 | /agents | таблица инструментов по риску; 20 инструментов | deploy-2 (TSX page) |
| `converting-documents-with-an-api` | 301 | /markdown-api | лимиты с причинами; исправить 100 MB/500 | deploy-2 (TSX page) |
| `free-notion-to-markdown-converter` | 301 | /notion-to-markdown | лицензия notion-to-md, лимит API 3/с | deploy-1 (guide) |
| `free-obsidian-to-markdown-converter` | 301 | /obsidian-to-markdown | правила схлопывания wikilink | deploy-1 (guide) |
| `how-to-open-md-file` | 301 | /how-to/open-md | шаги по ОС; исправить Notepad | deploy-2 (TSX page) |
| `markdown-to-html-converter` | 301 | / | таблица «сбой на каждом из 4 этапов» | deploy-2 (TSX page) |
| `markdown-to-word` | 301 | /markdown-to-word | --reference-doc (коротко) | deploy-1 (guide) |
| `publish-markdown-from-github-actions` | 301 | /github-action | минимальный workflow, раздел про форки | deploy-2 (TSX page) |
| `save-a-web-page-as-markdown` | 301 | /extension | outerHTML `<article>`, таблица клиперов | deploy-2 (TSX page) |
| `share-a-markdown-document-as-a-link` | 301 | /share-markdown | чек-лист отзыва, проверка в приватном окне | deploy-2 (TSX page) |
| `what-a-document-costs-an-assistant` | 301 | /agents | замеренная таблица токенов | deploy-2 (TSX page) |
| `what-not-to-keep-from-a-docx` | 301 | /word-to-markdown | таблица по элементам | deploy-1 (guide) |
| `best-markdown-editors` | 404 | — | ничего | — |
| `best-online-document-converters` | 404 | — | факты о хранении файлов у сервисов: кандидат в будущую проверенную страницу | — |
| `dillinger-alternatives` | 404 | — | ничего | — |
| `documentation-that-lives-in-the-repo` | 404 | — | ничего | — |
| `free-ai-document-summarizer` | 404 | — | ничего | — |
| `images-and-links-that-still-work` | 404 * | — | ничего (по порогу пересмотра) | — |
| `is-an-online-converter-safe` | 404 | — | ничего; утверждение о сети неверно | — |
| `markdown-escaping` | 404 * | — | *по порогу пересмотра: при спросе уходит в K на февраль | — |
| `markdown-tables-that-survive-conversion` | 404 | — | ничего (33 внутренние ссылки перенаправить) | — |
| `markdown-to-html-in-javascript` | 404 | — | ничего | — |
| `markdown-to-html-in-python` | 404 | — | ничего | — |
| `markdown-to-pdf` | 404 | — | ничего; кандидат в будущую /markdown-to-pdf | — |
| `markdown-vs-docx-for-documentation` | 404 * | — | ничего (по порогу пересмотра) | — |
| `markdown-vs-html` | 404 | — | ничего | — |
| `merging-many-markdown-files` | 404 | — | ничего | — |
| `pictures-in-a-document-export` | 404 | — | ничего | — |
| `release-notes-from-markdown` | 404 | — | ничего | — |
| `sanitising-markdown-safely` | 404 | — | ничего | — |
| `stackedit-alternatives` | 404 | — | ничего | — |
| `static-site-generator-or-converter` | 404 | — | ничего | — |
| `typora-alternatives` | 404 | — | ничего | — |

\* решается порогом пересмотра 18.11: при спросе статья остаётся и переписывается в феврале.

## Переводы, которые сейчас в индексе (57)

Это переводы, у которых были свои показы или клик (`INDEXED_TRANSLATIONS`). 18.11 по ним снимаю данные: перевод с кликом или ≥50 показами не уходит в 404 без твоего решения.

| Перевод | Сейчас по плану |
|---|---|
| `/de/blog/convert-docx-to-markdown` | 301 → /de/word-to-markdown |
| `/de/blog/convert-html-to-markdown` | 301 → /de/html-to-markdown |
| `/de/blog/convert-notion-export-to-markdown` | 301 → /de/notion-to-markdown |
| `/de/blog/free-obsidian-to-markdown-converter` | 301 → /de/obsidian-to-markdown |
| `/de/blog/markdown-to-word` | 301 → /de/markdown-to-word |
| `/es/blog/convert-html-to-markdown` | 301 → /es/html-to-markdown |
| `/es/blog/convert-notion-export-to-markdown` | 301 → /es/notion-to-markdown |
| `/es/blog/convert-powerpoint-to-markdown` | 301 → /es/powerpoint-to-markdown |
| `/es/blog/converting-documents-with-an-api` | 301 → /es/markdown-api |
| `/es/blog/free-obsidian-to-markdown-converter` | 301 → /es/obsidian-to-markdown |
| `/es/blog/how-to-open-md-file` | 301 → /es/how-to/open-md |
| `/es/blog/markdown-to-word` | 301 → /es/markdown-to-word |
| `/es/blog/save-a-web-page-as-markdown` | 301 → /es/extension |
| `/es/blog/what-not-to-keep-from-a-docx` | 301 → /es/word-to-markdown |
| `/fr/blog/convert-docx-to-markdown` | 301 → /fr/word-to-markdown |
| `/fr/blog/converting-documents-with-an-api` | 301 → /fr/markdown-api |
| `/fr/blog/save-a-web-page-as-markdown` | 301 → /fr/extension |
| `/de/blog/markdown-escaping` | **404** |
| `/de/blog/markdown-to-html-in-python` | **404** |
| `/de/blog/markdown-vs-docx-for-documentation` | **404** |
| `/de/blog/markdown-vs-html` | **404** |
| `/de/blog/pictures-in-a-document-export` | **404** |
| `/es/blog/best-online-document-converters` | **404** |
| `/es/blog/free-ai-document-summarizer` | **404** |
| `/es/blog/markdown-escaping` | **404** |
| `/es/blog/markdown-vs-docx-for-documentation` | **404** |
| `/es/blog/merging-many-markdown-files` | **404** |
| `/fr/blog/best-markdown-editors` | **404** |
| `/fr/blog/markdown-to-html-in-python` | **404** |
| `/fr/blog/markdown-vs-html` | **404** |
| `/fr/blog/merging-many-markdown-files` | **404** |
| `/de/blog/code-blocks-in-markdown` | решаешь 20.11 |
| `/de/blog/convert-confluence-page-to-markdown` | решаешь 20.11 |
| `/de/blog/front-matter-and-what-converters-do-with-it` | решаешь 20.11 |
| `/de/blog/markdown-footnotes-support` | решаешь 20.11 |
| `/de/blog/markdown-line-breaks-and-lists` | решаешь 20.11 |
| `/de/blog/what-is-pandoc` | решаешь 20.11 |
| `/es/blog/convert-confluence-page-to-markdown` | решаешь 20.11 |
| `/es/blog/convert-google-docs-to-markdown` | решаешь 20.11 |
| `/es/blog/front-matter-and-what-converters-do-with-it` | решаешь 20.11 |
| `/es/blog/markdown-line-breaks-and-lists` | решаешь 20.11 |
| `/es/blog/markdown-to-html-in-vs-code` | решаешь 20.11 |
| `/es/blog/markitdown-alternatives` | решаешь 20.11 |
| `/es/blog/self-contained-html-explained` | решаешь 20.11 |
| `/es/blog/what-is-pandoc` | решаешь 20.11 |
| `/fr/blog/code-blocks-in-markdown` | решаешь 20.11 |
| `/fr/blog/convert-google-docs-to-markdown` | решаешь 20.11 |
| `/fr/blog/front-matter-and-what-converters-do-with-it` | решаешь 20.11 |
| `/fr/blog/markdown-footnotes-support` | решаешь 20.11 |
| `/fr/blog/markdown-line-breaks-and-lists` | решаешь 20.11 |
| `/fr/blog/self-contained-html-explained` | решаешь 20.11 |
| `/it/blog/markdown-footnotes-support` | решаешь 20.11 |
| `/it/blog/markdown-line-breaks-and-lists` | решаешь 20.11 |
| `/it/blog/markitdown-alternatives` | решаешь 20.11 |
| `/it/blog/pandoc-alternatives-for-markdown-to-html` | решаешь 20.11 |
| `/it/blog/self-contained-html-explained` | решаешь 20.11 |
| `/it/blog/what-is-pandoc` | решаешь 20.11 |
