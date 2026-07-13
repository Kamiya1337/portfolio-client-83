---
name: Crimson Narrative
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#56423f'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8a726e'
  outline-variant: '#ddc0bc'
  surface-tint: '#a13e33'
  primary: '#892d23'
  on-primary: '#ffffff'
  primary-container: '#a94438'
  on-primary-container: '#ffdad5'
  inverse-primary: '#ffb4a9'
  secondary: '#615e57'
  on-secondary: '#ffffff'
  secondary-container: '#e7e2d9'
  on-secondary-container: '#67645d'
  tertiary: '#634449'
  on-tertiary: '#ffffff'
  tertiary-container: '#7d5c60'
  on-tertiary-container: '#ffd9dd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4a9'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#81271e'
  secondary-fixed: '#e7e2d9'
  secondary-fixed-dim: '#cbc6bd'
  on-secondary-fixed: '#1d1b16'
  on-secondary-fixed-variant: '#494640'
  tertiary-fixed: '#ffd9dd'
  tertiary-fixed-dim: '#e6bcc1'
  on-tertiary-fixed: '#2c1419'
  on-tertiary-fixed-variant: '#5d3f43'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  headline-display:
    fontFamily: EB Garamond
    fontSize: 64px
    fontWeight: '500'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: EB Garamond
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style
The design system embodies a premium editorial aesthetic that balances academic rigor with contemporary elegance. It is designed for high-end digital publishing, literary journals, or luxury cultural platforms. The personality is sophisticated, composed, and intellectually curious.

The visual style is **High-End Editorial with Minimalist foundations**. It prioritizes extreme legibility and generous whitespace to allow content to breathe. Key stylistic drivers include:
*   **Editorial Layout:** Large, expressive typography paired with strict grid alignment.
*   **Minimalist Refinement:** A "less is more" approach to UI chrome, using hair-line borders rather than heavy shadows.
*   **Subtle Glassmorphism:** Used sparingly for navigational overlays to maintain a sense of depth without compromising the "paper" quality of the beige surfaces.

## Colors
The palette is rooted in a "paper and ink" philosophy. The primary interaction color is a deep, earth-toned crimson, providing a sense of authority and passion.

*   **Primary (#A94438):** Used for key calls to action, active states, and editorial accents.
*   **Surface (#F5EFE6):** A soft cream beige that reduces eye strain compared to pure white and reinforces the premium "bookish" feel.
*   **Accent (#F7CCD1):** A pale pastel rose used for subtle highlights, hover states, or secondary backgrounds to soften the transition between crimson and beige.
*   **Ink (#1A1A1A):** A dark charcoal for all primary text to ensure high contrast while appearing softer and more natural than pure black.

## Typography
Typography is the cornerstone of this design system. We use a pairing of **EB Garamond** for headlines and **Manrope** for functional text.

*   **Headlines:** Should be set with tight leading and slight negative tracking for a "locked-in" editorial look. Large display sizes are encouraged for article intros.
*   **Body Text:** Manrope provides a clean, neutral counterpoint to the expressive serif. Line length for long-form reading should be capped at 65-75 characters for optimal readability.
*   **Labels:** Small caps with increased letter spacing are used for metadata, categories, and utility links to distinguish them from narrative text.

## Layout & Spacing
The layout follows a **12-column fixed grid** on desktop (max-width 1440px) and a **4-column fluid grid** on mobile.

*   **Vertical Rhythm:** Built on an 8px base unit. Sections are separated by large "voids" (120px+) to emphasize the premium feel and focus the user's attention.
*   **Editorial Asymmetry:** Elements often span 8 columns for content and 4 columns for white space or secondary metadata, creating a dynamic, magazine-style rhythm.
*   **Gutters:** Fixed at 24px to ensure breathing room between columns even at smaller resolutions.

## Elevation & Depth
Depth is conveyed through **tonal layering and glassmorphism** rather than traditional shadows.

*   **Surfaces:** The primary background is the cream beige (#F5EFE6). Secondary containers use a slightly lighter or darker tint (e.g., #F7CCD1 at 20% opacity) to create subtle hierarchy.
*   **Borders:** We use 1px "Hairline" borders in Primary Crimson (at 15% opacity) or Ink (at 10% opacity) to define structures without adding visual weight.
*   **Glassmorphism:** For navigation bars or sticky headers, use a backdrop-blur (12px) with a semi-transparent cream fill (#F5EFE6, 80% alpha) to maintain context of the content scrolling underneath.

## Shapes
The shape language is **Soft (0.25rem)**. While the design is predominantly rectangular and structural, subtle rounding on buttons and input fields prevents the UI from feeling too sharp or aggressive.

*   **Default (Soft):** 4px radius for buttons and form fields.
*   **Large (8px):** Used for cards or imagery containers to create a distinct frame.
*   **Strict Alignment:** All shapes must align perfectly to the grid lines to maintain the editorial integrity.

## Components
Consistent application of the design system's narrative across core elements:

*   **Buttons:** Primary buttons are solid Crimson (#A94438) with white text. Secondary buttons use a Crimson outline with a Cream background. Typography in buttons is always Manrope Bold.
*   **Cards:** Use minimal containers with 1px borders. Images within cards should have a slight 8px corner radius. Headlines in cards use EB Garamond.
*   **Inputs:** Clean lines with a bottom-only border (1px) in Ink (#1A1A1A). On focus, the border transitions to Primary Crimson.
*   **Chips/Tags:** Small, pill-shaped elements using the Accent color (#F7CCD1) with dark charcoal text.
*   **Lists:** Editorial lists utilize Crimson-colored numerals in EB Garamond for a sophisticated, ordered look.
*   **Overlays:** Modal backgrounds use a deep charcoal tint with 40% opacity to maintain focus on the "paper" surface of the dialog.