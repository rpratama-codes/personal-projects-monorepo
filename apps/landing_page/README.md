# Landing Page (`portal-personal`)

Personal portal / landing page for **Rizqi Pratama**, serving as the central hub linking to Portfolio, GitHub, Tech Blog, and Life Blog.

- **Monorepo path**: `apps/landing_page`
- **Moon project ID**: `landing_page`
- **Package name**: `portal-personal`

## Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **UI**: React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), Sass
- **Fonts**: `IBM Plex Serif`, `IBM Plex Sans`, & `IBM Plex Mono` via `next/font/google`
- **Formatter / Linter**: Biome (`@biomejs/biome`)

## Project Structure

```text
apps/landing_page/
├── app/
│   ├── _components/
│   │   ├── article-list.tsx # Interactive article list with blog filter tabs
│   │   ├── home-badge.tsx   # Reusable navigation badge component
│   │   └── home-badge.sass
│   ├── _lib/
│   │   └── blogger.ts       # Blogger API v3 + public JSON Feed client
│   ├── globals.sass         # Global styles
│   ├── layout.tsx           # Root HTML layout & site metadata
│   └── page.tsx             # Home portal page, external links & latest articles
├── public/                  # Favicons, web manifest, and badge media assets
├── .env.example             # Optional Blogger API v3 environment variables
├── moon.yml                 # Moon project & task configuration
├── next.config.ts           # Next.js configuration
├── postcss.config.mjs       # PostCSS / Tailwind CSS v4 configuration
├── package.json
└── tsconfig.json
```

## Blogger API Integration

The landing page fetches recent posts from [`tech.rpratama.web.id`](https://tech.rpratama.web.id) and [`life.rpratama.web.id`](https://life.rpratama.web.id) server-side with hourly ISR (`revalidate = 3600`):

- **Blogger API v3**: If `BLOGGER_API_KEY` is set (see `.env.example`), articles are fetched from `https://www.googleapis.com/blogger/v3/blogs/{blogId}/posts`.
- **Automatic Fallback**: If `BLOGGER_API_KEY` is not set (or if v3 fails), it automatically uses Blogger's public JSON Feed API (`https://{domain}/feeds/posts/summary?alt=json`).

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
