# AgriFlow Frontend MVP

AgriFlow is a responsive frontend MVP that helps farmers move from produce entry to market insight, buyer selection, transport matching, and a final summary in one guided flow.

This project is built with React, Vite, React Router, and Tailwind CSS. It is frontend-only and uses static mock data so it is ready for backend integration later without changing the current user experience.

## Features

- Welcome page with product introduction and guided entry point
- Produce input form with validation for crop, quantity, and location
- Static market insights for Kampala, Jinja, and Mbale
- Rule-based recommendation page showing `SELL NOW` or `WAIT`
- Buyer matching page with static buyer options
- Transport matching page with static truck options
- Summary page with produce details, selected buyer, selected transport, and estimated revenue
- Shared state across pages using React Context
- Responsive layouts for mobile, tablet, and desktop
- External agriculture-themed imagery managed from a single data file

## Tech Stack

- React 18
- Vite 5
- React Router DOM 6
- Tailwind CSS 3

## Project Structure

```text
AgroFlow/
|-- public/
|   |-- _redirects
|-- src/
|   |-- components/
|   |   |-- forms/
|   |   |-- layout/
|   |   |-- market/
|   |   |-- matching/
|   |   |-- media/
|   |   |-- navigation/
|   |   `-- ui/
|   |-- context/
|   |-- data/
|   |-- pages/
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- .gitignore
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vercel.json
`-- vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

## Production Build

```bash
npm run build
```

To preview the production bundle locally:

```bash
npm run preview
```

## Deployment

### Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Use these settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

This repo includes `vercel.json` so React Router routes rewrite to `index.html`.

### Netlify

1. Push this project to GitHub.
2. Create a new site from the repository in Netlify.
3. Use these build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

This repo includes `public/_redirects` so React Router routes resolve correctly on refresh.

## Notes

- The app is currently frontend-only and uses mock data from `src/data`.
- External image URLs are centralized in `src/data/pageImages.js` for easy replacement later.
- No backend services or environment variables are required for the current MVP.
