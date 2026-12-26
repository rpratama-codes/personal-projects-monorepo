# Portfolio (`personal-portfolio`)

Personal portfolio single-page application for **Rizqi Pratama**, featuring a hero introduction, an interactive project gallery, and detailed per-project views.

- **Monorepo path**: `apps/portfolio`
- **Moon project ID**: `portfolio`
- **Package name**: `personal-portfolio`

## Tech Stack

- **Framework / Bundler**: React 18, Vite 5
- **Routing & State**: React Router v6, Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Styling & UI**: Tailwind CSS v3, Sass, `@lottiefiles/react-lottie-player`, `react-feather`, `react-animated-cursor`, `react-markdown`
- **HTTP**: Axios
- **Linter**: ESLint 8 (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Deployment**: Vercel SPA rewrite & ignore-build config (`vercel.json`)

## Routes

| Path | Page Component | Description |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Hero section and project gallery grid |
| `/detail/:project_name` | `src/pages/ProjectDetail.jsx` | Full project details (stack, description, repo/demo/API/APK links, and other projects) |

## Project Structure

```text
apps/portfolio/
├── public/                  # Static assets (including Lottie animations)
├── src/
│   ├── assets/data.js       # Portfolio project catalog data
│   ├── components/          # Navbar, Footer, and custom cursor components
│   ├── pages/               # Home and ProjectDetail views
│   ├── redux/               # Redux store and app slice
│   ├── router/index.jsx     # React Router route definitions
│   ├── main.jsx             # App entry point
│   └── main.sass            # Global styles
├── index.html
├── moon.yml                 # Moon project & task configuration
├── tailwind.config.js
├── postcss.config.js
├── vercel.json              # Vercel ignoreCommand & SPA fallback rewrite
├── vite.config.js
└── package.json
```

## Running with Moon

Run from the monorepo root (see [`../../docs/moon-guide.md`](../../docs/moon-guide.md)):

```bash
# Install dependencies
moon run portfolio:install

# Start Vite dev server (exposed with --host)
moon run portfolio:dev

# Build production bundle (outputs cached in dist/)
moon run portfolio:build

# Lint JS/JSX files (zero warnings allowed)
moon run portfolio:lint

# Preview production build (automatically runs build first)
moon run portfolio:preview
```
