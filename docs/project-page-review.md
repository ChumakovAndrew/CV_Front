# Project page

**Status** READY FOR REVIEW

## Review order

1. `src/App.tsx` recognizes `#projects/:id` and fetches the detail endpoint without loading the project list for that route. The document title and navigation reflect the selected project. `src/components/Navbar.tsx` points the skip link at the detail section.
2. `src/components/Projects.tsx` links the title and cover to the project page. `src/data/projectContent.ts` shares cover and language selection across both views and derives a plain-text excerpt of at most 180 characters plus an ellipsis from the first paragraph containing text.
3. `src/components/ProjectDetails.tsx` renders the cover, technology stack, full Markdown and catalog link, along with loading, error, retry and not-found states.
4. `src/components/admin/ProjectEditor.tsx` exposes a deletion callback for the detail page. Saving refreshes the same project by ID. Deleting from the detail page returns to the catalog.

Descriptions use the current language or the available translation. Owners can include external links in Markdown. The view uses the existing project fields and the detail endpoint, with no additional migration beyond the projects table.

## Checks

- `npm run lint`, `npm run build` and `git diff --check` passed.
- Chromium at a 390 px viewport with Vite, Fastify and a temporary PGlite database passed direct links, catalog and homepage navigation, browser Back, language switching, full Markdown and the shortened excerpt, owner-only editing, renaming and replacing the photo, deletion, invalid and missing projects, and API failure followed by retry.

Deploy backend commit `6598a5d` before deploying this frontend so direct links can load their project details.

Awaiting review and approval before committing.
