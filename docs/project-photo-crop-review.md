# Project cover crop

**Status** READY FOR REVIEW

The project editor previews a centered 16:9 frame after an image is selected. The owner can move the photo with mouse or touch and adjust zoom or position with keyboard-accessible sliders. Discarding a selection restores the previous save behavior.

## Review order

1. `src/components/admin/ProjectEditor.tsx` reads and validates the selected photo, holds the crop draft and sends the encoded result through the existing project API.
2. `src/components/admin/ProjectPhotoCrop.tsx` displays the frame and handles pointer and keyboard controls.
3. `src/components/admin/projectPhoto.ts` clamps the crop to the source bounds and renders an exact 16:9 output up to 1600 × 900. Canvas encodes WebP where supported and can fall back to PNG.
4. `src/data/localization.ts` contains the new control labels and error message.

The API, database and profile photo editor require no changes. The crop is applied to a newly selected file when the project is saved. A saved cover can be reframed by selecting its source file again.

## Checks

- `npm run lint`, `npm run build` and `git diff --check` passed.
- Chromium at 390 px with real Fastify routes and a temporary PGlite database verified exact 16:9 output, centered portrait framing, landscape repositioning, keyboard zoom and pan, mouse and emulated touch dragging, discarding a replacement and matching image URLs on the card and detail page. The test checked the center pixel of the saved images against the expected crop.

Awaiting review and approval before committing.
