# SOUEAST S06

Лендинг: HTML, CSS (Tailwind), JS.

## Просмотр

Достаточно открыть в браузере готовый файл **`index.html`** (двойной клик или «Open with Live Server»). Node.js и сборка для просмотра **не нужны**.

## Если правишь проект

### Разметка (`layout.html`, `partials/`)

После изменений пересобери страницу (нужен [Node.js](https://nodejs.org)):

```bash
node scripts/build-html.mjs
```

Затем обнови вкладку с `index.html` в браузере.

### Стили (классы Tailwind в HTML)

Если добавляешь или меняешь utility-классы и их ещё нет в `assets/css/styles.css`:

```bash
npx tailwindcss -i src/input.css -o assets/css/styles.css --minify
```

Правки только в `src/input.css` (кастомные блоки) можно вносить и в `assets/css/styles.css` напрямую, без Tailwind CLI.

## Структура

| Путь                     | Назначение                                          |
| ------------------------ | --------------------------------------------------- |
| `index.html`             | Готовая страница для браузера (собирается скриптом) |
| `layout.html`            | Каркас: head, main, места для секций                |
| `partials/`              | Разметка по блокам (header, hero, perks и т.д.)     |
| `scripts/build-html.mjs` | Склейка `layout.html` + `partials/` → `index.html`  |
| `js/main.js`             | Интерактив: меню, табы, форма, цвет авто            |
| `assets/css/styles.css`  | Стили страницы                                      |
| `assets/css/fonts.css`   | Шрифты Onest, Onder                                 |
| `assets/images/`         | Картинки и иконки                                   |
| `src/input.css`          | Исходник Tailwind (если пересобираешь CSS)          |
| `tailwind.config.js`     | Настройки Tailwind                                  |
