# Editorial — Medium-Inspired Blogger Theme

A clean, distraction-free, Medium-like Blogger (Blogspot) theme built on **Blogger Layout Version 3 / Widget Version 2** with modular CSS/JS/XML source files and zero npm dependencies.

- **Monorepo path**: `apps/blogger_theme`
- **Moon project ID**: `blogger_theme`
- **Build output**: `dist/medium-theme.xml`

## Project Structure

```text
apps/blogger_theme/
├── src/
│   ├── theme.xml                  # Top-level Blogger XML template assembly
│   ├── partials/
│   │   ├── head.xml               # <head> SEO, Open Graph, Fonts, Theme Init, Skin
│   │   ├── header.xml             # Sticky header, search pill & mobile drawer
│   │   ├── blog-widget.xml        # Blog1 widget (feed cards, pagination, articles, 404)
│   │   ├── sidebar.xml            # Staff Picks, Recommended Topics, About card, footer links
│   │   └── newsletter-modal.xml   # Email Newsletter Popup modal (HTML2 widget)
│   ├── styles/
│   │   ├── blogger-vars.css       # Blogger Theme Designer <Variable> definitions
│   │   ├── variables.css          # Light & dark CSS custom properties
│   │   ├── base.css               # Reset, base typography, reading progress bar
│   │   ├── header.css             # Header, search pill, nav & theme toggle
│   │   ├── feed.css               # Two-column feed, topic tabs, cards & sidebar
│   │   ├── article.css            # Article typography, code blocks, bio, related & comments
│   │   ├── components.css         # Footer, 404 state, toast & newsletter modal
│   │   ├── responsive.css         # Responsive breakpoints
│   │   └── layout-editor.css      # Blogger Layout Editor (<b:template-skin>) styles
│   └── scripts/
│       ├── theme-init.js          # Flash-free dark mode hydration (<head>)
│       └── main.js                # Dark mode, search, progress bar, code copy, share, modal, related posts
├── preview/
│   ├── index.html                 # Interactive preview sharing src/styles/*
│   ├── preview.css                # Preview-only helpers
│   └── preview.js                 # Sample stories & Feed/Article view switcher
├── scripts/
│   ├── build.py                   # Compiles src/ -> dist/medium-theme.xml
│   └── validate.py                # Strict XML, Blogger v3/v2, and b:skin Variable validator
├── docs/
│   └── follow-it-setup.md         # Step-by-step Follow.it email newsletter setup guide
├── dist/                          # Generated build output (gitignored)
│   └── medium-theme.xml           # Ready-to-upload Blogger XML template
├── moon.yml                       # Moon tasks: build, validate, preview
└── README.md
```

## Features

- **Authentic Medium Layout**:
  - **Homepage / Label / Search Feed**: Two-column layout (`728px` story stream + sticky `368px` sidebar) with horizontal topic filter tabs, crisp 3:2 thumbnails, and hairline dividers.
  - **Single Article View**: Distraction-free `680px` editorial column with `Source Serif 4` body typography, `Inter` UI headings, `JetBrains Mono` code blocks (with one-click Copy buttons), Medium-style `· · ·` section breaks, and a top reading progress bar.
- **Interactive Reader Features** (zero dependencies):
  - **Email Newsletter Popup Modal** triggered by all Subscribe buttons (header, article byline, and author bio), editable directly from Blogger Layout.
  - **Dark Mode Toggle** with automatic system preference detection and flash-free hydration.
  - **Share Button** with icon + "Share" label, native Web Share API / clipboard copy, and toast notifications.
  - **Auto Reading Time** computed from article word count.
  - **Related Stories Grid** powered by Blogger's built-in JSON summary feed.
- **SEO & Blogger Native Support**:
  - Open Graph, Twitter Cards, canonical URLs, and `BlogPosting` JSON-LD structured data.
  - Full Blogger **Theme Designer** color variable support and organized **Layout** editor wireframe.
  - Native Blogger v2 threaded comments styled to match Medium's Responses section.

## Running with Moon

Run from the monorepo root (requires Python 3):

```bash
# Build dist/medium-theme.xml from src/
moon run blogger_theme:build

# Build and strictly validate XML + Blogger variables
moon run blogger_theme:validate

# Start local preview server (open http://localhost:8000/preview/)
moon run blogger_theme:preview
```

Or run directly inside `apps/blogger_theme/`:

```bash
python3 scripts/build.py
python3 scripts/validate.py
python3 -m http.server 8000
# Open http://localhost:8000/preview/
```

## How to Install on Blogger

1. Build the theme (`moon run blogger_theme:build`) to generate `dist/medium-theme.xml`.
2. Open your [Blogger Dashboard](https://www.blogger.com) and go to **Theme**.
3. Click the dropdown arrow next to **Customize** and choose **Backup** first.
4. Click the dropdown arrow again and select **Restore** → **Upload**, then choose `dist/medium-theme.xml` (or paste its contents via **Edit HTML**).

## Recommended Blogger Settings & Layout Setup

1. **Settings → Basic / Posts**:
   - Set **Max posts shown on main page** to `7`–`10`.
   - Enable **Meta Description** under *Search preferences* for best SEO.
2. **Layout**:
   - **Blog Logo & Title (`Header1`)**: Upload a clean logo or use the default editorial serif wordmark.
   - **Top Navigation (`PageList1`)**: Add your static pages (e.g., *About*, *Archive*, *Contact*).
   - **Feed Topic Tabs (`Label1`)**: Automatically displays your most-used labels as horizontal filter tabs.
   - **Staff Picks (`PopularPosts1`)**: Displays your top 4 popular posts in Medium's minimal Staff Picks format.
   - **Writing on this blog (`HTML1`)**: Edit this box to introduce your publication.
   - **Newsletter Popup (`HTML2`)**: Connect your Follow.it, Buttondown, Mailchimp, or Formspree endpoint URL. See [`docs/follow-it-setup.md`](./docs/follow-it-setup.md) for the complete Follow.it walkthrough.
   - **Footer Links (`LinkList1`)**: Add links like *About*, *Privacy*, *Terms*, and *RSS*.
3. **Theme → Customize**:
   - Adjust the accent color (default Medium green `#1a8917`) or text/surface colors right inside Blogger's Theme Designer.
