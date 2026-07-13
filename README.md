# Estatein Real Estate Website

A responsive real estate landing page built with **React**, **Vite**, and **Tailwind CSS**. It showcases a modern property marketplace design with animated hero content, featured listings, client testimonials, and a polished call-to-action section.

## Features

- **React + Vite** frontend application
- **Tailwind CSS** styling with custom utility classes and theming
- **Motion animations** via `motion/react` for entrance effects
- **Swiper.js** carousel sliders for featured properties and testimonials
- **Responsive navigation** with mobile menu and desktop links
- **Reusable component structure** for easy maintenance

## Project Structure

- `src/App.jsx` � Main application component and page layout
- `src/main.jsx` � React entry point that renders the app
- `src/index.css` � Global Tailwind styles and custom utility classes
- `src/components/` � UI sections and reusable components:
  - `Header.jsx`
  - `Hero.jsx`
  - `Cards.jsx`
  - `Featured.jsx`
  - `HowItWorks.jsx`
  - `Testimonials.jsx`
  - `Cta.jsx`
  - `Footer.jsx`
  - `Title.jsx`
  - `NavigationButton.jsx`
- `src/constants/data.js` � Static content, navigation links, property cards, testimonials, and footer links
- `src/motion/animation.js` � Reusable animation variants used across the app
- `public/images/` � Static assets used throughout the site

## Dependencies

- `react` & `react-dom`
- `vite` for fast development and production builds
- `tailwindcss` for utility-first styling
- `@remixicon/react` for icon components
- `swiper` for carousel slider functionality
- `motion` for viewport animation transitions

## Dev Dependencies

- `@vitejs/plugin-react`
- `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- `prettier`, `prettier-plugin-tailwindcss`
- TypeScript type definitions for React

## Available Scripts

From the project directory, run:

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build
npm run preview
npm run lint
```

## How the App Works

1. `Header` provides the site logo, navigation links, and responsive mobile menu.
2. `Hero` introduces the brand message, action buttons, and key customer statistics.
3. `Cards` highlights core real estate services and value propositions.
4. `Featured` displays a slider of curated property listings with prices and icons.
5. `HowItWorks` outlines the property discovery and buying process.
6. `Testimonials` shows client reviews inside a Swiper carousel.
7. `Cta` invites users to start their real estate journey.
8. `Footer` includes newsletter input, link groups, and social icons.

## Screenshots


![Screenshot](public/Screenshot.png)


## Author

- Name: Mohmj

[GitHub Profile](https://github.com/Mohm-j)