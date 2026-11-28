# Projects editor

**Status** READY FOR REVIEW

## Review order

1. `src/App.tsx` loads one shared project list for the homepage and Projects route. Successful writes refresh the list. A revision for the replaced image URL refreshes that image in Chromium even when the image element has previously loaded the same URL.
2. `src/components/Projects.tsx` renders the API cards, loading, error and empty states. It renders Markdown with the existing sanitizing renderer and falls back to the available description when the selected locale is empty.
3. `src/components/admin/ProjectEditor.tsx` uses the existing owner session, modal and language tabs. The editor supports adding and editing metadata, uploading or clearing a cover, and deleting with confirmation.
4. `src/data/api.ts` defines the project contract, and `src/data/localization.ts` supplies the labels. The static project list is removed from `src/data/portfolioData.ts`.

## Checks

- `npm run lint` and `npm run build` passed.
- The local Playwright check at a 390 px viewport used Vite and the real Fastify routes with a temporary PGlite database. It covered owner controls, creation with an English Markdown description and image, fallback to English, editing with Ukrainian Markdown and a replacement image, visibility on the homepage, cancellation and confirmation of deletion, an empty list on both routes, and retry after a failed list request.
- `git diff --check` passed.

Deploy the backend with migration `006_projects.sql` before deploying this frontend. The migration supplies the existing project descriptions and frontend covers. A successful empty API response shows the empty state.

Awaiting review and approval before committing.
