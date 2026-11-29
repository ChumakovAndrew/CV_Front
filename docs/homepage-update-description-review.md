# Homepage update descriptions

**Status** READY FOR REVIEW

`src/components/Updates.tsx` constrains each homepage update description to one line and shows an ellipsis when it overflows. The description column can shrink on narrow screens. The standalone Updates page renders the full description. When an update has both details and an optional link, the homepage positions the link to the right of the disclosure button. Expanded details appear below the action row. The homepage shows the category directly under the date in the right column on wider screens. The standalone page uses its existing disclosure and status layout.

Chromium verified ellipsis and single-line height on the homepage, full text on the standalone page, link placement to the right of Details, keyboard expansion below both controls, and status placement below the date at 390 px and 1440 px.

`npm run lint`, `npm run build` and `git diff --check` passed.

Awaiting review and approval before committing.
