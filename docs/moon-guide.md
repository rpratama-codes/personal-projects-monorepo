# Moon (Titon) Monorepo Technical Guide

This repository is orchestrated with **Moon**, a Rust-powered monorepo build system and task runner developed by **[Titon](https://titon.dev/)** (formerly **moonrepo** — see the [rebrand announcement](https://titon.dev/blog/titon)).

> **Naming note**: The organization and platform rebranded from *moonrepo* to **Titon** (`titon.dev`). The build system CLI and configuration files keep their established names: `moon`, `.moon/`, and `moon.yml`.

## Titon Ecosystem Overview

Titon provides two primary developer tools designed to work together across any language:

| Tool | Role | Config | Docs |
| --- | --- | --- | --- |
| **Moon** | Monorepo build system, project graph, smart caching, affected detection, and CI orchestration | `.moon/workspace.yml`, `moon.yml` | [titon.dev/moon/docs](https://titon.dev/moon/docs) |
| **Proto** | Multi-language version manager (Node.js, pnpm, Python, Go, Rust, etc.) with lockfiles & shims | `.prototools` | [titon.dev/proto/docs](https://titon.dev/proto/docs) |

Both tools are written in Rust and extensible via WebAssembly (WASM) plugins.

## Installing Moon & Proto

Using Proto (recommended by Titon for consistent tool versions across machines):

```bash
# Install proto
curl -fsSL https://moonrepo.dev/install/proto.sh | bash

# Install moon via proto
proto install moon
```

Or install `moon` directly via npm/shell as documented at [titon.dev/moon/docs](https://titon.dev/moon/docs).

Verify installation:

```bash
moon --version
```

## Workspace Configuration in This Repo

### 1. `.moon/workspace.yml`

Defines the projects included in Moon's project graph and VCS settings for affected-file detection:

```yaml
projects:
  landing_page: 'apps/landing_page'
  portfolio: 'apps/portfolio'

vcs:
  defaultBranch: "main"
  provider: "github"
```

- **`projects`**: Maps logical project keys to relative directories. Can also accept globs (e.g., `'apps/*'`, `'packages/*'`).
- **`vcs`**: Tells Moon which branch (`main`) and provider (`github`) to compare against when determining affected projects/tasks (`--affected` and `moon ci`).

### 2. Per-Project `moon.yml`

Each app declares its own `moon.yml` defining its project `id` and `tasks`.

Key settings used across this repo:

| Setting | Purpose | Example in This Repo |
| --- | --- | --- |
| `id` | Explicitly sets/overrides the project identifier used in CLI targets (`moon run <id>:<task>`) | `id: 'landing_page'`, `id: 'portfolio'` |
| `tasks.<name>.command` | Command to execute from the project directory | `'next build --turbopack'`, `'vite build'` |
| `tasks.<name>.outputs` | Build artifacts persisted in Moon's cache and restored on cache hits | `['.next']`, `['dist']` |
| `tasks.<name>.deps` | Task dependencies executed before the task runs (`~:` scopes to the current project) | `['~:build']` on `start` and `preview` |
| `tasks.<name>.preset` | Applies built-in task option defaults (`server` or `watcher`) | `preset: 'server'` on `dev`, `start`, `preview` |
| `tasks.<name>.inputs` | Files hashed for cache invalidation (defaults to all non-ignored files in the project) | `['app/**/*']` on `landing_page:lint` |
| `tasks.<name>.options.cache` | Enables/disables caching for a task | `cache: false` on `landing_page:lint` (since `--write` mutates files in place) |

#### About `preset: 'server'`

Long-running server tasks (`dev`, `start`, `preview`) use `preset: 'server'` (which replaces the deprecated `local: true` option). It automatically sets:

- `cache: false` — never caches server output
- `outputStyle: 'stream'` — streams logs directly to the terminal
- `persistent: true` — keeps the process alive until interrupted
- `runInCI: false` — excludes the server from `moon ci` runs

## Target Syntax & Running Tasks

Moon uses `<project>:<task>` target syntax:

| Command | Meaning |
| --- | --- |
| `moon run landing_page:dev` | Run `dev` in `landing_page` |
| `moon run portfolio:preview` | Run `portfolio:build` first (via `deps`), then `portfolio:preview` |
| `moon run :build` | Run `build` across **all** projects that define a `build` task |
| `moon run :lint` | Run `lint` across **all** projects |
| `moon run landing_page:build portfolio:build` | Run multiple targets in parallel |
| `moon run :build --affected` | Run `build` only for projects affected by current git changes |
| `moon ci` | Run all CI-eligible tasks affected since `vcs.defaultBranch` (`main`) |

### Inspecting the Project Graph

```bash
# List all projects and resolved task targets (JSON)
moon query projects

# Inspect a single project's tasks, inputs, and outputs
moon project landing_page
moon project portfolio

# Visualize the project or action graph
moon project-graph
moon action-graph
```

## Caching & `.gitignore`

Moon caches task results and declared `outputs` (`.next` for `landing_page`, `dist` for `portfolio`) inside `.moon/cache`.

- `.moon/cache` and `.moon/docker` are ignored in the root [`.gitignore`](../.gitignore).
- If none of a task's `inputs` changed since the last run, Moon skips execution and restores cached outputs instantly.
- Force a fresh run bypassing cache with `--force` (e.g. `moon run portfolio:build --force`) or `--no-cache`.

## Adding a New App or Package

To onboard a new project (for example, `apps/assistant_be` or a shared library in `packages/`):

1. Create or populate the project directory under `apps/<name>` (or `packages/<name>`).
2. Add a `moon.yml` inside the project directory:
   ```yaml
   id: 'assistant_be'

   tasks:
     dev:
       command: '<dev command>'
       preset: 'server'

     build:
       command: '<build command>'
       outputs:
         - 'dist'
   ```
3. Register it in [`.moon/workspace.yml`](../.moon/workspace.yml):
   ```yaml
   projects:
     landing_page: 'apps/landing_page'
     portfolio: 'apps/portfolio'
     assistant_be: 'apps/assistant_be'
   ```
   *(Alternatively, replace the map with globs such as `- 'apps/*'` and `- 'packages/*'` once every directory has a valid project setup.)*
4. Keep shared ignore patterns in the root [`.gitignore`](../.gitignore) rather than creating duplicate per-app `.gitignore` files.
5. Verify Moon discovers the new project and its tasks:
   ```bash
   moon project assistant_be
   ```

## Optional Next Steps

As the monorepo grows, consider adopting these Titon features:

- **Pinned Toolchains (`.prototools` + `.moon/toolchains.yml`)**: Pin exact Node.js / pnpm / language versions so every developer and CI runner uses identical runtimes ([toolchain docs](https://titon.dev/moon/docs/toolchain)).
- **Task Inheritance (`.moon/tasks/`)**: Share common tasks (e.g., `lint`, `typecheck`, `test`) across projects by language or tag instead of duplicating them in every `moon.yml`.
- **CI Integration**: Use Titon's GitHub Actions (`setup-toolchain`, `run-report-action`) with `moon ci` ([CI guide](https://titon.dev/moon/docs/guides/ci)).

## Official Resources

- Titon Homepage: https://titon.dev/
- Rebrand Announcement ("moonrepo is now Titon"): https://titon.dev/blog/titon
- Moon Documentation: https://titon.dev/moon/docs
- Proto Documentation: https://titon.dev/proto/docs
- GitHub Organization: https://github.com/moonrepo
