# Project links and technology stack

**Status** READY FOR REVIEW

1. `src/components/admin/ProjectEditor.tsx` pre-fills the optional repository and live demo URL fields. Clearing one saves null through the existing owner write flow.
2. `src/components/ProjectLinks.tsx` renders configured links. The project list and detail page both use it.
3. `src/components/Projects.tsx` places the stack at the bottom of the text column. `src/components/ProjectDetails.tsx` renders the stack after the Markdown description.
4. `src/data/projectContent.ts` builds an excerpt across Markdown paragraphs. `src/index.css` limits it to the number of full lines that fit next to the cover, with fixed fallbacks for narrow views and browsers without CSS typed division.
5. `src/data/api.ts` and `src/data/localization.ts` provide the API types and Ukrainian and English labels.

`npm run lint`, `npm run build` and `git diff --check` passed. Chromium with Fastify and temporary PGlite verified creating both links, rendering them on the homepage and catalog and on the detail page, replacing the demo link, clearing the repository link, and stack placement. A separate Chromium check measured four visible description lines for visitors and two for the owner when the edit action occupied space, and verified the mobile three-line limit.

Run the frontend with backend commit `8d7c931` and migration `007_project_links.sql`.

Awaiting review and approval before committing.
