---
name: Academic Portfolio
colors:
  surface: '#f1fbff'
  surface-dim: '#d1dce0'
  surface-bright: '#f1fbff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eaf5fa'
  surface-container: '#e4f0f4'
  surface-container-high: '#dfeaef'
  surface-container-highest: '#d9e4e9'
  on-surface: '#131d21'
  on-surface-variant: '#424753'
  inverse-surface: '#283236'
  inverse-on-surface: '#e7f3f7'
  outline: '#727784'
  outline-variant: '#c2c6d5'
  surface-tint: '#095bbf'
  primary: '#00418f'
  on-primary: '#ffffff'
  primary-container: '#0058bc'
  on-primary-container: '#c3d4ff'
  inverse-primary: '#adc6ff'
  secondary: '#615f4d'
  on-secondary: '#ffffff'
  secondary-container: '#e4e0ca'
  on-secondary-container: '#656351'
  tertiary: '#364651'
  on-tertiary: '#ffffff'
  tertiary-container: '#4d5e69'
  on-tertiary-container: '#c5d7e4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004494'
  secondary-fixed: '#e7e3cd'
  secondary-fixed-dim: '#cac7b2'
  on-secondary-fixed: '#1d1c0e'
  on-secondary-fixed-variant: '#494737'
  tertiary-fixed: '#d3e5f2'
  tertiary-fixed-dim: '#b7c9d5'
  on-tertiary-fixed: '#0c1d27'
  on-tertiary-fixed-variant: '#384953'
  background: '#f1fbff'
  on-background: '#131d21'
  surface-variant: '#d9e4e9'
  glass-surface: rgba(255, 255, 255, 0.4)
  glass-border: rgba(255, 255, 255, 0.6)
  luminous-glow: '#B3E5FC'
  deep-ink: '#2D3436'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  button-text:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  margin-desktop: 80px
  margin-mobile: 20px
  gutter: 24px
  container-max: 1440px
  section-gap: 120px
---

## Brand & Style
The design system embodies a premium, ethereal aesthetic designed for sophisticated editorial and professional platforms. It evokes a sense of weightlessness and clarity through a **Glassmorphism** style, utilizing frosted surfaces and luminous atmospheric lighting. 

The target audience is high-end clientele who value elegance and a calm, curated digital environment. The UI should feel like a high-fashion digital editorial—airy, expansive, and highly tactile despite its digital nature. Visual interest is generated through light refraction, soft chromatic blurs, and depth created by translucent layering rather than solid color blocks.

## Colors
The palette is centered around "Academic Portfolio," a spectrum of soft blues ranging from deep cerulean accents to pale, icy washes. This is balanced by a pale yellow pastel that provides warmth and a "sun-drenched" quality to the interface.

- **Backgrounds:** Never solid white. Use wide-span radial gradients blending `tertiary_color_hex` and `secondary_color_hex` at 5% opacity to create an atmospheric foundation.
- **Primary:** Reserved for high-intent actions and critical brand signifiers.
- **Glass Effects:** Surfaces use `glass-surface` with a `backdrop-filter: blur(12px)`.
- **Contrast:** Typography primarily uses `deep-ink` for legibility against the light, airy backgrounds.

## Typography
The typography strategy creates a high-contrast hierarchy between the literary, authoritative **Playfair Display** and the functional, modern **Manrope**.

- **Headlines:** Use Playfair Display for all headings. Large display sizes should use tighter letter spacing to emphasize the editorial feel.
- **Body:** Manrope is used for all long-form text and UI labels to ensure maximum readability against translucent backgrounds.
- **Styling:** Use `label-caps` for eyebrows and small categorizations to provide a structured, professional rhythmic anchor to the fluid layout.

## Layout & Spacing
The layout follows a "Fluid-Fixed" hybrid model. While content is contained within a 12-column grid for structure, background elements and luminous blurs should bleed to the edge of the viewport to maintain the airy, expansive feeling.

- **Negative Space:** Use generous vertical padding (`section-gap`) to allow components to "breathe." Content should never feel cramped.
- **Alignment:** Headlines are frequently centered or offset with significant left-padding to create an asymmetrical, sophisticated editorial flow.
- **Breakpoints:**
  - **Desktop:** 12 columns, 80px margins.
  - **Tablet:** 8 columns, 40px margins.
  - **Mobile:** 4 columns, 20px margins.

## Elevation & Depth
Depth is conveyed through **refraction and translucency** rather than traditional heavy shadows.

- **The Stack:** Background (Gradients) > Mid-ground (Luminous blurs) > Foreground (Glass surfaces) > Interaction (High-contrast primary elements).
- **Glassmorphism:** Use `backdrop-filter: blur(20px)` on cards and navigation bars. Add a subtle 1px inner border using `glass-border` to simulate the edge of a glass pane catching the light.
- **Shadows:** Use "Ambient Glows" instead of shadows. Use a large-radius (40px+) shadow with very low opacity (5-8%) tinted with the `primary_color_hex` to make elements appear as if they are floating in a lit environment.

## Shapes
The design system utilizes organic, highly rounded forms to reinforce the "soft" and "airy" brand personality.

- **Primary Radius:** Use a minimum of 24px for cards and containers.
- **Interactive Elements:** Buttons and tags should be fully pill-shaped.
- **Consistency:** Maintain the high roundedness even for small elements like input fields and checkboxes to ensure a cohesive, gentle visual language.

## Components
- **Glass Cards:** The primary container. Features a 20px blur, a 1px white semi-transparent border, and 32px of internal padding.
- **Buttons:** 
  - *Primary:* Solid `primary_color_hex` with white text, pill-shaped.
  - *Secondary:* Frosted glass texture with a `primary_color_hex` border and text.
- **Input Fields:** Semi-transparent white fill (10% opacity) with a soft blur and 24px corner radius. Focus states should trigger a soft cerulean outer glow.
- **Chips & Tags:** Small, pill-shaped elements with a light cerulean wash and `label-caps` typography.
- **Lists:** Separated by thin, low-opacity white lines rather than heavy borders, maintaining the "weightless" feel.
- **Featured Sections:** Use large-scale photography with soft-focus edges that blend into the background gradients.