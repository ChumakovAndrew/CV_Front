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

### Unfiltered timeline

The update timeline shows all entries in descending date order. Category labels and expandable details remain available. Lint, build, and whitespace checks passed. Ready for review.

Removed the Tools and skills heading from the Info panel while retaining the list.

Removed the visual bullets and indentation from the profile highlights while retaining list semantics.

Removed the top-bar identity link. The profile remains accessible from the sidebar.

Refined the update timeline with a continuous connector, compact event markers, and a separate date column on wider layouts. Lint, build, and whitespace checks passed.

### Updates page and profile timeline

The profile retains its original timeline with an All updates text link. The sidebar and link open the full timeline at `#updates`. The legacy `#experience` URL still opens the timeline. Both views share the same data, and the full view retains expandable details and project links.

Lint, build, and whitespace checks passed. Chromium at 320 and 1440 px verified direct links, browser Back, language switching, focus on cross-view anchors, and horizontal overflow. Ready for review.

Increased the profile content maximum width from 69 rem to 75.9 rem.

The standalone Updates page uses text-only category controls with a semibold active filter. The home timeline displays all entries.

### Projects page

The profile keeps Featured Projects and adds an All projects text link. That link and the sidebar open the standalone catalog at `#projects`, reusing the same cards and data.

Lint, build, and whitespace checks passed. Chromium at 320 and 1440 px verified the home cards, direct links and reload, browser Back, language switching, and the active sidebar item.
