# IRONCORE GYM Landing Page

A responsive React landing page built with Vite.

This project showcases an Ironcore Gym marketing page with a sticky navigation bar, hero section, feature cards, an about section, testimonials, and a footer.

## Features

- Sticky responsive navbar with anchor links and a mobile hamburger menu
- Hero section with headline, CTA buttons, statistics, and a visual card
- Data-driven feature grid and testimonials section
- About section with image and feature list
- Footer with contact details and hours
- Theme toggle for dark/light mode
- Fully responsive CSS using Grid and Flexbox
- Global CSS variables and design system defined in `src/index.css`

## Project structure

- `src/App.jsx` — application entry and component composition
- `src/components/Navbar.jsx` — navigation bar, theme toggle, mobile menu
- `src/components/Hero.jsx` — hero section and hero visual
- `src/components/Features.jsx` — feature cards grid
- `src/components/About.jsx` — about section with image and details
- `src/components/Testimonials.jsx` — testimonials grid
- `src/components/Footer.jsx` — footer content
- `src/index.css` — global styles, responsive breakpoints, and CSS variables
- `src/assets` — local image assets used by the page

## Getting started

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Notes

- Image assets are imported from `src/assets` instead of using external URLs.
- All styling is contained in `src/index.css`.
- The page is designed to work at desktop widths and smaller screens down to mobile.
