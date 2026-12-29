# Personal Projects Monorepo

A personal projects monorepo managed with **Moon** by [Titon](https://titon.dev/) (formerly **moonrepo**).

## Repository Structure

```text
personal-projects-monorepo/
├── .moon/
│   └── workspace.yml        # Moon workspace & project graph configuration
├── apps/
│   ├── blogger_theme/       # Medium-inspired Blogger XML theme (modular src + Python build)
│   ├── landing_page/        # Personal portal site (Next.js + TypeScript)
│   ├── portfolio/           # Personal portfolio SPA (React + Vite)
│   └── assistant_be/        # Reserved directory (currently empty / not yet configured)
├── docs/
│   └── moon-guide.md        # Technical guide for using Moon (Titon) in this monorepo
├── packages/                # Reserved for shared internal packages
└── .gitignore               # Unified root ignore rules for all apps & Moon caches
```

## Applications (`apps/`)

| Project ID (Moon) | Directory | Package Name | Framework / Stack | Status |
| --- | --- | --- | --- | --- |
| `landing_page` | [`apps/landing_page`](./apps/landing_page/README.md) | `portal-personal` | Next.js 16 (Turbopack), React 19, TypeScript, Tailwind CSS v4, Sass, Biome | Active |
| `portfolio` | [`apps/portfolio`](./apps/portfolio/README.md) | `personal-portfolio` | React 18, Vite 5, React Router 6, Redux Toolkit, Tailwind CSS v3, Sass, ESLint | Active |
| `blogger_theme` | [`apps/blogger_theme`](./apps/blogger_theme/README.md) | `blogger_theme` | Blogger Layout v3 XML, Vanilla CSS/JS, Python 3 build & validator | Active |
| — | `apps/assistant_be` | — | — | Placeholder (empty) |

### 1. `landing_page` (`apps/landing_page`)

Personal portal / landing page for Rizqi Pratama featuring quick-access badges to Portfolio, GitHub, Tech Blog, and Life Blog.

- **Stack**: Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, Sass, Biome
- **Key tasks**:
  - `moon run landing_page:install` — Install dependencies (`npm install`)
  - `moon run landing_page:dev` — Start Next.js dev server with Turbopack
  - `moon run landing_page:build` — Production build (outputs cached in `.next`)
  - `moon run landing_page:start` — Build (if needed) and start production server
  - `moon run landing_page:lint` — Format `./app` with Biome (`--write`)
- **Details**: See [`apps/landing_page/README.md`](./apps/landing_page/README.md).

### 2. `portfolio` (`apps/portfolio`)

Personal portfolio single-page application showcasing projects with a hero section, project gallery, and dynamic project detail pages (`/detail/:project_name`).

- **Stack**: React 18, Vite 5, React Router 6, Redux Toolkit, Tailwind CSS v3, Sass, Lottie, React Feather, ESLint
- **Key tasks**:
  - `moon run portfolio:install` — Install dependencies (`npm install`)
  - `moon run portfolio:dev` — Start Vite dev server (`vite --host`)
  - `moon run portfolio:build` — Production build (outputs cached in `dist`)
  - `moon run portfolio:lint` — Lint `.js`/`.jsx` files with ESLint (`--max-warnings 0`)
  - `moon run portfolio:preview` — Build (if needed) and preview production bundle
- **Details**: See [`apps/portfolio/README.md`](./apps/portfolio/README.md).

### 3. `assistant_be` (`apps/assistant_be`)

Currently an empty placeholder directory reserved for a future backend service. It is not yet registered in `.moon/workspace.yml`.

## Quick Start with Moon (Titon)

This monorepo uses **Moon**, the Rust-powered monorepo build system and task runner built by [Titon](https://titon.dev/) (formerly moonrepo).

### Prerequisites

- **Node.js** & **npm** (plus **pnpm** for `landing_page:lint` via `pnpm dlx`)
- **Moon CLI** (`moon`) — installable standalone or via [Proto](https://titon.dev/proto) (Titon's multi-language version manager)

### Common Commands

Run all commands from the monorepo root:

```bash
# Install dependencies for all projects
moon run :install

# Run development servers
moon run landing_page:dev
moon run portfolio:dev

# Build a specific app or all apps
moon run landing_page:build
moon run portfolio:build
moon run :build

# Lint all apps
moon run :lint

# Run only tasks affected by git changes
moon run :build --affected

# Inspect registered projects and tasks
moon query projects
moon project landing_page
moon project portfolio
```

For full technical details on Moon's architecture, configuration, caching, presets, CI workflows, Proto toolchain management, and adding new projects, read [`docs/moon-guide.md`](./docs/moon-guide.md).

## Deployment (Vercel)

Each active app is deployed as its own Vercel project connected to this monorepo with its **Root Directory** set to the app folder:

- **`landing_page`**: Root Directory `apps/landing_page` (configured via [`apps/landing_page/vercel.json`](./apps/landing_page/vercel.json))
- **`portfolio`**: Root Directory `apps/portfolio` (configured via [`apps/portfolio/vercel.json`](./apps/portfolio/vercel.json), e.g. `portfolio.rpratama.web.id`)

Both apps use [`scripts/vercel-ignore.sh`](./scripts/vercel-ignore.sh) as their `ignoreCommand` so Vercel skips rebuilding an app when its files have not changed since its previous deployment.
