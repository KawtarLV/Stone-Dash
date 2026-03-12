# Falling Stones – Electron + React + Vite

A lightweight desktop arcade prototype where you dodge falling stones. The UI is built with React 19 + Vite, packaged for desktop with Electron 34, and bundled via `electron-builder`.

## Gameplay
- Launch the app and click **Start** to enter the arena.
- Move the character left/right with the arrow keys.
- Stones fall in three lanes and reshuffle order every few seconds.
- Score ticks up over time; a proximity collision ends the run and shows your score.

## Tech Stack
- Renderer: React 19, React Router 7, Vite 6 (HashRouter for Electron-friendly routing)
- Shell: Electron 34 (`electron/main.mjs` is the entry defined in `package.json`)
- Packaging: `electron-builder` (config in `electron-builder.yml`, outputs to `release/`)

## Prerequisites
- Node.js 20+ (recommended for Vite 6 / Electron 34)
- npm (ships with Node)

## Getting Started (Dev)
1) Install deps
```bash
npm install
```
2) Run the renderer dev server (Vite)
```bash
npm run dev
```
3) In a second terminal, launch Electron pointing at the dev server
```bash
npm start
```
Electron loads `http://localhost:5173` inside the desktop window. Hot reload works for renderer code.

## Production Build & Packaging
Build the renderer and create platform-specific installers/binaries in `release/`:
```bash
npm run build
```
`npm run build` runs `vite build` then `electron-builder` using `electron-builder.yml`. Update `productName` and `appId` there before shipping.

## Project Layout
- `src/` React UI (Home screen, Game scene, components, styles)
- `electron/main.mjs` Electron entry point used for dev and packaged apps
- `public/` static assets (icons, backgrounds, character/stone sprites)
- `dist/` Vite production output (generated)
- `release/` Installer/portable artifacts from `electron-builder` (generated)

## Controls & Tuning
- Controls: Arrow Left / Arrow Right
- Stone speeds and spawn timings: see `src/components/style/stone.css` and `src/game/Game.jsx`
- Collision threshold and score interval: tweak in `src/game/Game.jsx`
- Alert text: also in `src/game/Game.jsx`

## Helpful Scripts
- `npm run dev` – Vite dev server
- `npm start` – Launch Electron against the dev server
- `npm run build` – Build renderer + package app

## Notes
- The repo includes a legacy `main.js` (CommonJS) that loads `index.html`; the active Electron entry is `electron/main.mjs` set in `package.json`.
- Routing uses `HashRouter` to avoid file-protocol issues in packaged apps.
