# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Адмінсторінка

Запустіть бекенд на `127.0.0.1:3100` із паролем власника, заданим через `npm run auth:setup` у репозиторії бекенду і фронтенд командою `npm run dev`. Натисніть «Увійти» у правому верхньому куті фронтенду й введіть пароль власника. Редагування доступне на сторінках «Про мене», «Оновлення» та в блозі. Старе посилання `/#admin` відкриває «Оновлення». Через Vite запити до `/api/v1` підуть до локального бекенду.

У розгорнутому середовищі обслуговуйте `/api/v1` через той самий домен по HTTPS. Після входу JWT зберігається в пам’яті сторінки. Після виходу, перезавантаження або завершення сесії увійдіть повторно. Публічні About, блог і Updates завантажують вміст із цього API. Збережені зміни видно, коли публічна сторінка завантажує дані.

Після входу натисніть «Додати статтю» у списку блогу. Введіть заголовки UK і EN або завантажте файли `.md`, щоб заповнити поля з файлів. Порожній Markdown зберігає мовну версію з її заголовком і повідомленням про переклад. Редагування відкривається зі сторінки статті. Видалення статті прибирає обидві версії.

Редактор потребує двомовного JSON API для `POST /api/v1/admin/blog/articles` і `PUT /api/v1/admin/blog/articles/:slug/:locale`. Дату й адресу генерує бекенд.

Щоб замінити або обрізати фото профілю, увійдіть і відкрийте «Редагувати фото» на головній. Один збережений кадр використовується на головній і в навбарі. Потрібен бекенд із маршрутами фото профілю та застосованою міграцією `004_profile_photo.sql`.
