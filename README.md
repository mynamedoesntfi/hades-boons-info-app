# Hades Boons Info (Microfrontend)

Remote microfrontend that surfaces a lightweight “boon codex” UI for the Hades 2 host shell. The bundle is designed to be mounted by `hades-boons-base` via Module Federation while still supporting local standalone development with Vite.

## Quick Start

```bash
npm install
npm run dev        # launches at http://localhost:5174
npm run build      # emits dist/ with remoteEntry.js
```

## Module Federation Contract

- **Remote name:** `boon_info`
- **Exposed module:** `./App` → `src/RemoteApp.tsx`
- **Shared dependencies:** `react`, `react-dom` (singletons)
- **Dev server port:** `5174` (so it can run alongside the host shell on 5173)

In the host shell, load the remote with:

```ts
const BoonInfoApp = lazy(() => import('boon_info/App'))
```

Ensure the host’s federation config points to this project’s `remoteEntry.js` (served locally from `http://localhost:5174/remoteEntry.js` during development).

## Feature Overview

- Curated list of sample boons with deity, rarity, and aspect metadata
- Client-side deity filter
- Responsive layout and card styling for embedding within other shells

Extend the data in `src/data/boons.ts` or wire the list to live API calls as requirements evolve.
