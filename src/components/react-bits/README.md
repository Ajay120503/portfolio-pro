# React Bits components

Vendored from https://github.com/DavidHDev/react-bits on 2026-09-10.

- BlurText: `src/content/TextAnimations/BlurText/BlurText.jsx`
- SpotlightCard: `src/content/Components/SpotlightCard/SpotlightCard.jsx` and `.css`

BlurText uses the existing Framer Motion dependency, semantic inline markup for headings, accessible text, and reduced-motion support. SpotlightCard styling is customized in App.css. The upstream license is preserved in LICENSE.md.

Catalog: https://reactbits.dev/get-started/index

Added from the official React Bits JavaScript/CSS registry on 2026-12-14:

- FlexCarousel: https://reactbits.dev/r/FlexCarousel-JS-CSS.json (uses `ogl`)
- CircularCarousel: https://reactbits.dev/r/CircularCarousel-JS-CSS.json
- CurvedLoop: https://reactbits.dev/r/CurvedLoop-JS-CSS.json
- CursorGrid: https://reactbits.dev/r/CursorGrid-JS-CSS.json

These components retain upstream behavior, including keyboard/touch interactions,
visibility-based animation pausing, and reduced-motion handling. Formatting follows
this project. Carousel labels and WebGL fallback handling are adapted for this portfolio.
Portfolio styles in App.css size them for desktop and full-width mobile layouts.

Toolkit logo assets are vendored from Devicon v2.17.0 (https://github.com/devicons/devicon),
with its license in public/toolkit/LICENSE. The `*-card.svg` artwork wraps those logos
in locally generated cards; all toolkit images are served locally.

CircularCarousel also accepts `minScale` (default `0`) to keep logo cards legible
on narrow screens while allowing the sides of the ring to extend into the clipped
viewport. FlexCarousel uses a scrollable image fallback when WebGL 2 is unavailable.

Hero refresh: TechText is vendored from
https://reactbits.dev/r/TechText-JS-CSS.json (2026-12-14), with no new dependencies.
Its root uses a block-styled span to fit inside the semantic hero heading; a
screen-reader text equivalent preserves the heading content. The original headline
wording is retained. Idle sweep, dragging, and click kicks are disabled in this
placement; cursor-driven vector outlines remain enabled.

FlexCarousel keyboard stepping uses the last rendered layout so image-size updates
between animation frames cannot remap an arrow-key movement twice.

Lanyard is vendored from https://reactbits.dev/r/Lanyard-JS-CSS.json (2026-12-14),
using Three.js. The hero loads it lazily, with a static badge while loading or when
WebGL is unavailable. A ready marker waits for the personal textures to load before
showing the canvas. The accessible label describes the portrait and reverse side;
upstream reduced-motion handling and pointer/touch physics are retained.

Badge front/back artwork and strap are generated locally from the existing Ajay
portrait by `node scripts/generate-lanyard.mjs`. Optimized WebP textures and an SVG
strap live in public/lanyard. No external model or image requests are required.

The hero uses a medium resting badge size. Lanyard's `widthFill` prop (default
`0.72`) controls the maximum badge width relative to its home region; the hero uses
`0.84`. With `fullScreen`, the transparent canvas is attached to the document body
and fills the viewport, while its camera keeps the resting badge anchored to the
hero. This allows dragging outside the hero without clipping. Pointer hit testing
captures gestures on the badge only, leaving links, menus, forms, and scrolling
available elsewhere. The badge follows the hero during scrolling and hides when
the hero leaves view. Full-screen rendering caps idle frames and pixel density.

Project gallery refresh (2026-12-14):

- TargetCursor: https://reactbits.dev/r/TargetCursor-JS-CSS.json.
  Warm reticle brackets snap to interactive elements on fine-pointer devices.
  The styled native pointer remains visible, including inside native dialogs;
  text fields keep their normal editing cursor. Touch devices omit the reticle.
- FlexCarousel uses widescreen project previews, explicit previous/next controls,
  one-click selection across the gallery, and a clickable HTML image fallback
  during initialization or when WebGL is unavailable. Native controls do not
  trigger the gallery's drag/select handlers.

The project gallery opens a full-screen native dialog, which provides
focus containment, Escape-to-close, focus restoration, all project metadata, and
external live/source links. The lanyard ignores gestures inside open dialogs.

The duplicate Depth Carousel was removed along with its GSAP dependency. On
screens up to 760px wide, the Flex gallery and both contact panels extend to the
screen edges. Mobile preview sizing keeps project names and controls unobstructed;
`verticalPosition` (default `0.5`) reserves space below the preview when needed.
