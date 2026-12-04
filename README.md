# Binayak Datta — CSE Portfolio

Personal portfolio website for **Binayak Datta**, Computer Science and Engineering student and aspiring software developer. Built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **PDF Resume Generation:** Client-side PDF-1.4 generator (`src/utils/pdfGenerator.ts`)

## Run Locally

**Prerequisites:** Node.js 20+ and npm

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Available Scripts

- `npm run dev` — Start local Vite dev server on port `3000`
- `npm run build` — Build production static bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)
- `npm test` — Run unit tests (`tsx --test src/utils/portfolioLogic.test.ts`)
- `npm run clean` — Remove `dist/` build output

## Deploy to Vercel

This project is a static Vite SPA configured with `vercel.json` and deploys directly to Vercel with zero extra configuration:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
