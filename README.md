# UI & Motion Lab — Option B Portfolio Monorepo

An interactive frontend engineering portfolio designed for **LinkedIn** visitors, showcasing **Angular**, **React**, **TypeScript**, **JavaScript**, and **CSS** designs (login flows, component animations, and layouts) under one unified static build.

## Architecture (Option B Single-Repo Monorepo)

```
portfolio/
├── shell/           # Main portfolio shell (React + TypeScript + CSS, Vite) -> /
├── demos-react/     # Standalone React demos -> /demos/react/
├── demos-angular/   # Standalone Angular 14 demos -> /demos/angular/
├── demos-vanilla/   # Standalone JavaScript / TypeScript / CSS demos -> /demos/vanilla/
└── scripts/
    └── assemble.js  # Merges all 4 builds into dist/
```

## Quick Start

1. **Install dependencies** (root + all 4 apps):
   ```bash
   npm install && npm run install:all
   ```

2. **Run all apps in development mode** (with Vite proxy routing `/demos/*` from `localhost:5173`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

3. **Build the unified production output into `dist/`**:
   ```bash
   npm run build
   ```

4. **Preview the assembled production build**:
   ```bash
   npm run serve
   ```
   Open `http://localhost:4173`.

## Customize for Your LinkedIn Profile

- Edit your name, headline, LinkedIn URL, GitHub URL, and email in [`shell/src/data/profile.ts`](shell/src/data/profile.ts).
- Add or edit showcase items in [`shell/src/data/demos.ts`](shell/src/data/demos.ts).
- Share direct deep links in LinkedIn posts, e.g.:
  - `https://your-domain.com/?demo=angular-otp-login`
  - `https://your-domain.com/?demo=react-split-login`
  - `https://your-domain.com/?demo=vanilla-magnetic-ui`
