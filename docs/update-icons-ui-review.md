# Timeline icon picker

**Status** APPROVED

1. `src/components/updateIcons.ts` maps the six API icon identifiers to existing Lucide icons and supplies the category default.
2. `src/components/admin/UpdatesEditor.tsx` renders a localized radio group with previews. Automatic previews the selected category icon and sends null when resetting a saved selection.
3. `src/components/Updates.tsx` renders the selected icon on the homepage and standalone timeline. The default also handles older records without an icon field. The homepage shows the two newest updates, and the standalone timeline retains the complete list. Chromium verified the limit against three seeded records.
4. `src/data/api.ts` and `src/data/localization.ts` define the supported identifiers and labels.
5. `src/components/SectionTitle.tsx` omits the extra heading margin. Chromium verified a computed 0 px margin under Updates, Featured Projects and Info at 390 px and 1440 px.

`npm run lint`, `npm run build` and `git diff --check` passed. Chromium with real Fastify routes and temporary PGlite checked editing and creation, keyboard selection, both timeline views and resetting to Automatic.

The local Docker API is running backend commit `9736b55` with migration `008_update_icons.sql`.

`src/components/Hero.tsx` renders the homepage photo at 140 × 140 px from the small breakpoint. Chromium measured 64 px at 390 px and 140 px at 768 px and 1440 px.

The profile heading uses 26 px from the small breakpoint. Chromium measured 20 px at 390 px and 26 px at 768 px and 1440 px.

`src/components/Projects.tsx` reduces homepage cover width by 26 px where the cover and text sit side by side. Chromium measured an approximately 14.6 px total reduction in cover height at 768 and 1440 px. The frame retains 16:9.

The homepage grid starts 24 px below the profile block.

The profile section uses 15 px of top padding.

Project list rows use 14 px vertical padding between entries.

On the homepage, the summary is omitted when the update has details or a link. Chromium verified both routes and all combinations of the two actions.
