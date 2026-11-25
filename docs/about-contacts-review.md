# Рев’ю контактів на About

Статус — схвалено.

`src/components/About.tsx` показує блок контактів лише у профілі на головній. Окрема сторінка `#about` більше не додає цей блок після Markdown. Зміна стосується лише відображення.

`npm run lint`, `npm run build` і `git diff --check` пройшли. `node /tmp/cv-about-contacts.mjs` підтвердила у Chromium відсутність блоку на About та наявність усіх трьох посилань на головній.
