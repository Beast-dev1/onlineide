# onlineide

Desktop IDE – Phase 1 (Foundation and Core IDE).

## Structure

- **desktop-ide/** – Monorepo
  - **apps/web** – Next.js frontend
  - **apps/desktop** – Electron desktop wrapper
  - **services/api** – API service (Express)
  - **services/runner** – Code execution (Docker, single instance per user)
  - **packages/editor** – Monaco editor integration
  - **packages/ui** – Shared UI components
  - **packages/utils** – Shared utilities

## Run (Phase 1.1)

```bash
cd desktop-ide
npm install
npm run dev:desktop
```

Desktop window opens and loads the Next.js app. For dev, Next runs on port 3000 and Electron loads it.

## Scripts

- `npm run dev:web` – Next.js only (http://localhost:3000)
- `npm run dev:desktop` – Next.js + Electron (waits for Next then opens window)
- `npm run build` – Build web and desktop
- `npm run start:desktop` – Run Electron only (assumes Next is already running in dev)
