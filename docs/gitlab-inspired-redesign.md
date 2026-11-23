# GitLab-inspired CV redesign

Ready for review.

Review the portfolio shell and the navigation first, followed by the profile overview, project rows, skills panel, and contact links. The React components use the existing portfolio data and shared color tokens for both themes. The mobile menu supports Escape and returns focus to its button.

The layout uses a left navigation rail on desktop and a collapsible section menu on smaller screens. The profile and repository list are specific to this CV. Existing placeholder destinations for the CV download and project links remain in place.

## Verification

- `npm run lint` passed.
- `npm run build` passed.
- `git diff --check` passed.
- Chromium checks passed at 320, 820, 1024, and 1440 px. The checks covered the Projects link, both palettes, persistence after reload, and horizontal overflow. At mobile widths, they also covered opening the menu with Enter, closing it with Escape, and focus restoration.

Awaiting review before the commit.

## Panel scrolling

The content panel occupies the available viewport height and scrolls independently of the header and desktop sidebar. The mobile menu opens over the panel. Section links scroll the panel, and keyboard users can focus the panel and scroll with Page Down.

Lint, production build, and the whitespace check passed. Chromium at 360 and 1440 px confirmed that Page Down moves the panel while the header and window stay in place, and that the Projects link reveals its target inside the panel.

## Screenshot review

The reference informed the compact header and sidebar, neutral outer canvas, inset content panel, small profile avatar, and two-column distribution of portfolio panels. The sidebar marks the current fragment. At narrow widths the navigation collapses and content panels stack.

Lint, production build, and whitespace checks passed. Chromium at 320 and 1440 px verified the absence of horizontal overflow, section highlighting and in-panel navigation, and persistence of the dark theme.

## Profile screenshot review

The profile view brings the avatar and handle to the top of the content panel. The primary column shows the technology groups and a project feed. The secondary column contains profile information and contacts. Warm technology labels reflect the reference's accent colors without implying contribution counts.

Lint, the production build, and the whitespace check passed. Chromium verified the profile layout, in-panel project navigation, and theme switching at 320, 1024, and 1440 px.
