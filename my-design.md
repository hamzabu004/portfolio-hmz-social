---
version: beta
name: HMZ.SOCIAL
description: Architectural minimalism meets journalistic gravitas. A portfolio for a Computer Scientist specilizing in Product Development, Data Extraction, Business Intelligence, Process Automation, Visual Intelligence, HPC Solutions, and Technical Training
colors:
  primary: "#262A4A"
  secondary: "#c98300"
  tertiary: "#c98300"
  neutral: "#ffffff"
  on-tertiary: "#FFFFFF"
  border: "#c98300"
  hairline: "#e5e5e5"
  link: "#0000EE"
  shadow: "#000000"
typography:
  display-hero:
    fontFamily: WiredDisplay
    fontSize: 64px
    fontWeight: 400
  h1:
    fontFamily: WiredDisplay
    fontSize: 3rem
    fontWeight: 700
  body-md:
    fontFamily: BreveText
    fontSize: 1rem
    fontWeight: 400
  label-caps:
    fontFamily: Apercu
    fontSize: 0.75rem
    fontWeight: 600
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: 0px
    padding: "14px 36px"
    typography: "{typography.label-caps}"
    letterSpacing: "0.05em"
    interactions:
      default: "Solid sharp shadow offset by 5px (x, y)"
      hover: "Shadow expands to 7.5px offset"
      active: "Shadow disappears, button translates 5px (x, y) to simulate press"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: 0px
    padding: 10px
    shadow: none
  input:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: 0px
    padding: 0px
---

# HMZ.SOCIAL

## Overview
A portfolio website of a computer scientist with minimal design and showcasing elegance. Architectural minimalism meets journalistic gravitas.

## Implementation Specifications
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Dark Mode:** Implement utilizing Next.js `next-themes`. When toggled, invert the `primary` (text) and `neutral` (background) semantic tokens, ensuring the `tertiary` accent color remains unchanged for high-emphasis actions. The button shadow color should adapt to maintain contrast against the background.

### Tailwind Configuration Mapping
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Mapped for dark mode inversion via CSS variables
        primary: 'var(--color-primary, #262A4A)', 
        neutral: 'var(--color-neutral, #ffffff)', 
        secondary: '#c98300',
        tertiary: '#c98300',
        'on-tertiary': '#FFFFFF',
        border: '#c98300',
        hairline: '#e5e5e5',
        link: '#0000EE',
        'shadow-color': 'var(--color-shadow, #000000)'
      },
      fontFamily: {
        wired: ['WiredDisplay', 'serif'],
        breve: ['BreveText', 'serif'],
        apercu: ['Apercu', 'sans-serif']
      },
      borderRadius: {
        none: '0px'
      },
      boxShadow: {
        // Custom geometric shadows for buttons
        'solid': '5px 5px 0px var(--color-shadow, #000000)',
        'solid-hover': '7.5px 7.5px 0px var(--color-shadow, #000000)'
      }
    }
  }
}