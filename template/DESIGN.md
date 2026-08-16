---
name: Lexis & Co.
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdf'
  on-secondary-container: '#626262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d1b1a'
  on-tertiary-container: '#868381'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '300'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-mobile: 24px
  margin-desktop: 64px
---

## Brand & Style
The design system embodies the principles of **Editorial Minimalism**. It is designed for a high-end legal context where silence and space represent authority and clarity. The aesthetic prioritizes high-contrast typography, structural grid lines, and an absolute rejection of decorative trends like shadows or gradients. 

The emotional response should be one of "Stark Sophistication"—a digital experience that feels like a premium linen-paper document. The target audience is high-net-worth individuals and corporate entities who value precision, discretion, and intellectual rigor.

## Colors
The palette is monochromatic and restrictive to maintain an atmosphere of calm.
- **Surface**: The primary background is an ultra-pale cream (#FCFCFC), providing a softer, more premium feel than pure digital white.
- **Ink (Primary)**: Deep matte charcoal (#111111) is used for all primary text and structural elements to ensure maximum legibility and authority.
- **Stone (Secondary/Accent)**: Muted gray (#666666) is reserved for secondary information, meta-data, and disabled states.
- **Divide**: A subtle light gray (#E5E5E5) is used for the 1px hairline borders that define the layout.

## Typography
The typographic hierarchy relies on the tension between a classical Serif and a modern, technical Sans-Serif.
- **Headlines**: Use Playfair Display. Headlines should be treated with generous top-padding to allow the letterforms to breathe. 
- **Body**: Use Inter with a Light (300) weight. The increased line-height (1.6) is mandatory to ensure an effortless reading experience for dense legal content.
- **Labels**: Small-caps with increased letter-spacing are used for navigation items and section headers to provide a structural, architectural feel.

## Layout & Spacing
The layout uses a **Strict Fixed Grid** system modeled after high-end broadsheet newspapers.
- **Grid**: A 12-column grid on desktop with 32px gutters. 
- **Margins**: Exceptionally wide margins (64px+) are used to "frame" the content, signaling luxury through the intentional "waste" of screen real estate.
- **Hairlines**: Use 1px borders (#E5E5E5) to separate major sections (Header, Footer, Sidebar). These lines should span the full width of the container.
- **Mobile**: On mobile devices, the grid collapses to 4 columns with 24px margins, maintaining the 1px horizontal dividers between content blocks.

## Elevation & Depth
This design system uses a **Flat Layering** model. 
- **No Shadows**: There are no box-shadows or drop-shadows permitted in the design.
- **Depth via Borders**: Depth is communicated strictly through the presence or absence of 1px borders. 
- **Z-Index**: Overlays (such as navigation drawers or modals) do not use blurs. They appear as solid #FCFCFC blocks with a 1px border (#111111) to distinguish them from the background.

## Shapes
The shape language is **Strictly Geometric and Sharp**.
- **Corner Radius**: All elements—including buttons, input fields, and cards—have a 0px border radius. 
- **Visual Integrity**: Sharp corners reinforce the "professional and precise" nature of the law firm. Circular elements are only permitted for iconography if necessary, though squared icons are preferred.

## Components
- **Buttons**: Rectangular with 0px radius. Primary buttons are solid #111111 with #FCFCFC text. Secondary buttons use a 1px #111111 border with no fill.
- **Input Fields**: Bottom-border only (1px #E5E5E5). When focused, the border transitions to #111111. Labels use `label-caps` styling positioned above the line.
- **Cards**: Cards are not "boxes" but sections defined by 1px horizontal dividers. Do not use background fills to define card areas; use whitespace.
- **Navigation**: Desktop navigation should be spaced broadly. Hover states should be a simple opacity change (from 100% to 60%) or a subtle 1px underline.
- **Lists**: Legal lists should use a simple 1px left-border "accent" for the active item rather than a background highlight.
- **Accents**: Use the Stone Gray (#666666) for footers and "fine print" sections to reduce visual weight.