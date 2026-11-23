# GitHub-inspired CV redesign

Ready for review.

The CV uses a graphite palette, compact profile panel, and repository-style project cards. Start with the navigation and profile, then review project links, skills, and contact details. The existing portfolio data supplies the content and destinations. The redesign adds no dependencies or network requests.

Existing placeholder destinations remain in the CV data and markup.

## Verification

- `npm run lint` passed.
- `npm run build` passed.
- `git diff --check` passed.
- Chromium checks passed at 360, 820, and 1440 px. The page had no horizontal overflow and keyboard focus was visible. At 360 and 820 px, Enter opened the menu and the Projects link navigated to the correct section.

The redesign is ready for review before committing.

## Palette review

Aligned the canvas, header, borders, text, links, topics, and primary action with the GitHub dark palette. The profile and project cards now share the canvas color. After this update, lint, production build, and the whitespace check passed.

## Light and dark themes

The page reads the saved preference before rendering and falls back to the browser's color scheme on first visit. The navigation button updates the active palette and stores the preference when browser storage is available.

Review the header button and both palettes. Lint, the production build, and the whitespace check passed. Chromium checks at 360 and 1440 px covered the initial system theme, keyboard switching, the rendered background, persistence after reload, and horizontal overflow.
