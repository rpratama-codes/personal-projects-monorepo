# Landing Page (`portal-personal`)

Personal portal / landing page for **Rizqi Pratama**, serving as the central hub linking to Portfolio, GitHub, Tech Blog, and Life Blog.

- **Monorepo path**: `apps/landing_page`
- **Moon project ID**: `landing_page`
- **Package name**: `portal-personal`

## Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **UI**: React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), Sass
- **Fonts**: `IBM Plex Serif` & `Poppins` via `next/font/google`
- **Formatter / Linter**: Biome (`@biomejs/biome`)

## Project Structure

```text
apps/landing_page/
├── app/
│   ├── _components/
│   │   ├── home-badge.tsx   # Reusable navigation badge component
│   │   └── home-badge.sass
│   ├── globals.sass         # Global styles
│   ├── layout.tsx           # Root HTML layout & site metadata
│   └── page.tsx             # Home portal page & external links
├── public/                  # Favicons, web manifest, and badge media assets
├── moon.yml                 # Moon project & task configuration
├── next.config.ts           # Next.js configuration
├── postcss.config.mjs       # PostCSS / Tailwind CSS v4 configuration
├── package.json
└── tsconfig.json
```

## Running with Moon

Run from the monorepo root (see [`../../docs/moon-guide.md`](../../docs/moon-guide.md)):

```bash
# Install dependencies
moon run landing_page:install

# Start development server (http://localhost:3000)
moon run landing_page:dev

# Build for production (outputs cached in .next/)
moon run landing_page:build

# Start production server (automatically runs build first)
moon run landing_page:start

# Format ./app with Biome
moon run landing_page:lint
```
