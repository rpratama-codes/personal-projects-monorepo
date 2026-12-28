# Editorial — Medium-Inspired Blogger Theme

A clean, distraction-free, Medium-like Blogger (Blogspot) theme built on **Blogger Layout Version 3 / Widget Version 2** with zero external JS dependencies.

## Files

- `medium-theme.xml` — Ready-to-upload Blogger XML template.
- `preview.html` — Standalone interactive preview (open directly in any browser to test both the Feed and Article views, topic tabs, search, bookmarks, claps, and dark mode).

## Features

- **Authentic Medium Layout**:
  - **Homepage / Label / Search Feed**: Two-column layout (`728px` story stream + sticky `368px` sidebar) with horizontal topic filter tabs, crisp 3:2 thumbnails, and hairline dividers.
  - **Single Article View**: Distraction-free `680px` editorial column with `Source Serif 4` body typography, `Inter` UI headings, `JetBrains Mono` code blocks (with one-click Copy buttons), Medium-style `· · ·` section breaks, and a top reading progress bar.
- **Interactive Reader Features** (zero dependencies, persisted in `localStorage`):
  - **Dark Mode Toggle** with automatic system preference detection and flash-free hydration.
  - **Reading List / Bookmarks** on both feed cards and articles, displayed live in the sidebar.
  - **Clap Button** (up to 50 claps per story) & native share / copy link with toast notifications.
  - **Auto Reading Time** computed from article word count.
  - **Related Stories Grid** powered by Blogger's built-in JSON summary feed.
- **SEO & Blogger Native Support**:
  - Open Graph, Twitter Cards, canonical URLs, and `BlogPosting` JSON-LD structured data.
  - Full Blogger **Theme Designer** color variable support and organized **Layout** editor wireframe.
  - Native Blogger v2 threaded comments styled to match Medium's Responses section.

## How to Install on Blogger

### Option A: Upload XML (Recommended)
1. Open your [Blogger Dashboard](https://www.blogger.com) and go to **Theme**.
2. Click the dropdown arrow next to **Customize** and choose **Backup** first (to save your old theme).
3. Click the dropdown arrow again and select **Restore** → **Upload**.
4. Select `medium-theme.xml`.

### Option B: Paste via Edit HTML
1. Go to **Theme** → dropdown next to **Customize** → **Edit HTML**.
2. Select all (`Ctrl+A` / `Cmd+A`) and delete the existing code.
3. Paste the full contents of `medium-theme.xml` and click **Save** (floppy disk icon).

## Recommended Blogger Settings & Layout Setup

1. **Settings → Basic / Posts**:
   - Set **Max posts shown on main page** to `7`–`10`.
   - Enable **Meta Description** under *Search preferences* for best SEO.
2. **Layout**:
   - **Blog Logo & Title (`Header1`)**: Upload a clean logo or use the default editorial serif wordmark.
   - **Top Navigation (`PageList1`)**: Add your static pages (e.g., *About*, *Archive*, *Contact*).
   - **Feed Topic Tabs (`Label1`)**: Automatically displays your most-used labels as horizontal filter tabs. Edit the widget to pin specific labels if desired.
   - **Staff Picks (`PopularPosts1`)**: Displays your top 4 popular posts in Medium's minimal Staff Picks format.
   - **Writing on this blog (`HTML1`)**: Edit this box to introduce your publication or embed a newsletter signup link.
   - **Footer Links (`LinkList1`)**: Add links like *About*, *Privacy*, *Terms*, and *RSS*.
3. **Theme → Customize**:
   - Adjust the accent color (default Medium green `#1a8917`) or text/surface colors right inside Blogger's Theme Designer.

## Local Preview

Open `preview.html` directly in your browser (or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000/preview.html`) to test the homepage feed, single article view, topic tabs, search, bookmarks, claps, and dark mode before uploading.
