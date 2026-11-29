# Project list layout

**Status** READY FOR REVIEW

`src/components/Projects.tsx` renders one project per row on the homepage and in the catalog, with dividers between rows. When the section is at least 30 rem wide, the cover sits to the left of the title, excerpt and technology stack. On narrower sections, the cover sits above the text. The 16:9 frame contains the full image and both the cover and title link to the project page.

Chromium verified four projects across both surfaces at 390 px, 768 px and 1440 px. The checks covered row count, responsive cover placement, 16:9 frames, whole-image fitting and navigation to the project from the cover. The existing project actions and API contract are shared by the same component.

`npm run lint`, `npm run build` and `git diff --check` passed.

Awaiting review and approval before committing.
