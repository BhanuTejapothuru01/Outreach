---
name: Hyper-Saturation
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#564052'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#897083'
  outline-variant: '#dcbed4'
  surface-tint: '#a900a9'
  primary: '#a900a9'
  on-primary: '#ffffff'
  primary-container: '#ff00ff'
  on-primary-container: '#510051'
  inverse-primary: '#ffabf3'
  secondary: '#106e00'
  on-secondary: '#ffffff'
  secondary-container: '#38fe13'
  on-secondary-container: '#107100'
  tertiary: '#ab3600'
  on-tertiary: '#ffffff'
  tertiary-container: '#fc5d1d'
  on-tertiary-container: '#531500'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd7f5'
  primary-fixed-dim: '#ffabf3'
  on-primary-fixed: '#380038'
  on-primary-fixed-variant: '#810081'
  secondary-fixed: '#79ff5b'
  secondary-fixed-dim: '#2ae500'
  on-secondary-fixed: '#022100'
  on-secondary-fixed-variant: '#095300'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59c'
  on-tertiary-fixed: '#390c00'
  on-tertiary-fixed-variant: '#832700'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Anton
    fontSize: 120px
    fontWeight: '400'
    lineHeight: 100px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Anton
    fontSize: 80px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 44px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 16px
spacing:
  grid-margin: 24px
  gutter: 16px
  border-width-thick: 4px
  border-width-standard: 2px
  stack-overlap: -32px
---

## Brand & Style
This design system embraces a **Maximalist-Brutalist** aesthetic, intentionally rejecting the constraints of modern minimalism. It is designed for an audience that thrives on sensory stimulation—creatives, gamers, and digital subcultures who view the UI as a canvas rather than just a tool. 

The brand personality is unapologetic, loud, and energetic. The emotional response should be one of high-octane excitement and controlled chaos. Expect dense information density, overlapping elements that challenge traditional hierarchy, and a "more is more" philosophy regarding texture and layering.

## Colors
The palette utilizes "Illegal Screams"—colors that clash intentionally to create visual vibration. 
- **Primary (Electric Pink):** Used for critical actions and dominant brand elements.
- **Secondary (Neon Green):** Used for success states and high-contrast accents against pink.
- **Tertiary (Bright Orange):** Used for warnings and supplemental data points.
- **Neutral (Absolute Black):** Used for thick borders, heavy shadows, and grounding the vibrant hues.

Backgrounds should rarely be white; use pale tints of the primary or secondary colors to maintain high saturation across the entire viewport.

## Typography
Typography is a structural element, not just a carrier of information. 
- **Headlines:** Use **Anton** for massive, impactful titles. Overlap headlines with images or secondary text blocks to create depth.
- **Body:** **Space Grotesk** provides a technical yet readable grotesque feel that balances the intensity of the headlines.
- **Data/Labels:** **Space Mono** reinforces the Brutalist, "under-construction" aesthetic for metadata and button labels.

Scale is extreme. Do not be afraid of text that bleeds off the edge of the screen or occupies 60% of the initial fold.

## Layout & Spacing
The layout follows a **Rigid Fluid Hybrid**. While elements are pinned to a 12-column grid, they frequently break the grid through negative margins and "sticker" placements.

- **Dense Packing:** Minimize white space. If a gap exists, fill it with a pattern, a secondary label, or a decorative border.
- **Overlapping:** Use negative spacing (`stack-overlap`) to tuck cards behind headlines or place "sticker" components over the corners of image containers.
- **Breakpoints:** 
  - **Desktop (1440px+):** 12 columns, heavy overlapping.
  - **Tablet (768px):** 6 columns, reduced overlap to maintain legibility.
  - **Mobile (375px):** 2 columns, vertical stacking with 4px borders separating all sections.

## Elevation & Depth
Depth is achieved through **Hard Layering** rather than soft shadows.
- **Hard Shadows:** Use 100% opacity black offsets (e.g., `8px 8px 0px #000000`) to lift elements.
- **Textures:** Apply grain or halftone patterns to background layers to create a physical, printed feel.
- **Z-Index Play:** Content should feel like a pile of physical cutouts. Use high-contrast outlines to separate overlapping layers of the same color.

## Shapes
This design system uses a **Sharp (0)** roundedness philosophy. Every corner is a crisp 90-degree angle. This reinforces the Brutalist architectural influence and maximizes the impact of the thick black borders.

Geometric shapes (circles, triangles) should be used as decorative "stickers" or background motifs, but functional containers must remain strictly rectangular.

## Components
- **Buttons:** Rectangular with `border-width-thick`. On hover, the button should shift its hard shadow to `0px 0px`, simulating a physical press. Use **Space Mono** for button text.
- **Cards:** Heavy 4px black borders. Headers should have a contrasting background color (e.g., Pink card with a Green header bar).
- **Inputs:** High-contrast backgrounds (e.g., neon green input on a pink background). Use thick underlines instead of full boxes for a more "raw" feel.
- **Stickers:** Small, high-rotation (random -5 to +5 degrees) badges used for tags, prices, or "New" alerts. These should always sit on the highest Z-index.
- **Lists:** Separated by `border-width-standard` horizontal lines. Items should change to a clashing background color on hover.
- **Checkboxes:** Large, square boxes with a heavy "X" mark instead of a checkmark.