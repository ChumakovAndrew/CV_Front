# Developer Dashboard

## Profile and portfolio

Ready for review.

The profile header exposes the contact section and opens the browser print dialog for saving the CV as a PDF. Sidebar navigation links to Overview, Experience, Projects and Skills within the scrollable content panel. Experience uses verified portfolio commit milestones. Project cards use the existing project descriptions as README summaries and display source and demo links when destinations are available.

Review the profile actions and section links first, followed by the Experience dates and revisions, project cards, skills modules, and right-hand contact and tools panel. Print styles flatten the scrolling layout and use a light palette.

### Verification

- `npm run lint` passed.
- `npm run build` passed.
- `git diff --check` passed.
- Chromium at 320 and 1440 px verified keyboard navigation, the Contact anchor, internal scrolling, and that Download CV invokes printing. Both viewports generated an A4 PDF using Chromium's print engine.

Activity is the next increment, after review and commit of the profile and portfolio changes.

### Language selection

The header switches the full CV between Ukrainian and English. Ukrainian is the default and the choice persists in the browser when storage is available. The current section remains selected while switching. The page language, title, dates, accessibility labels, and print content follow the selection.

Lint, the production build, and the whitespace check passed. Chromium at 320 and 1440 px verified both languages, section preservation, reload persistence, and the absence of horizontal overflow.

### Profile navigation

The sidebar uses a compact profile row with an avatar, consistent section icons, and an accent marker for the current section. Info and contact links point to the existing panels.

Lint, build, and whitespace checks passed. Chromium at 320 and 1440 px verified the avatar, active marker state, keyboard navigation to contacts, and the localized contact label.

## Updates feed

Ready for review. The Updates section replaces Experience and accepts both the current `#updates` link and older `#experience` links.

To publish an update, add an entry to `src/data/updates.ts` with a unique `id`, an ISO calendar date (`YYYY-MM-DD`), a category (`working` or `news`), and a title and description in both languages. Optionally supply localized `details` and `linkLabel`, and a shared `href`. The most recent dates appear first. For entries with the same date, file order is preserved. Rebuild and publish the site for readers to see the change.

The two initial entries summarize verified portfolio changes. The in-progress filter has an empty state until an entry is added.

Lint, build, and whitespace checks passed. Chromium at 320 and 1440 px verified the legacy link, keyboard filtering and detail expansion, English localization, in-panel navigation, and horizontal overflow.

Removed the profile facts list and introductory paragraph from the Info panel. Lint, build, and whitespace checks passed.

Removed the Contact and Download CV actions from the profile header. Lint, build, and whitespace checks passed.

Removed the Collaboration panel and its sidebar link.
