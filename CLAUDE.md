# CLAUDE.md

Personal website of Ahmad Hijazi: an identity site that reads like a CV. German is the main language, English the
second. The design is dark and minimal, with a fixed left column and a scrolling right column. Projects come last and
are never the main thing.

## Commands

Run them in `web/`. Run `npm run ci` before calling a change done.

```bash
npm start            # dev server, http://localhost:4200
npm test             # unit tests once
npm run lint         # ESLint, incl. the layer rules (lint:fix to auto-fix)
npm run format       # Prettier
npm run ci           # lint, format, type check, tests with coverage, build
```

## Architecture

Angular 22 with standalone components, signals and zoneless change detection. All code is under `web/src/app`:

| Layer         | Job                                                     | May import                    |
| ------------- | ------------------------------------------------------- | ----------------------------- |
| `core/models` | Data types in plain TypeScript, no Angular or RxJS      | `core/models`                 |
| `core`        | Texts and language                                      | `core`                        |
| `shared`      | Small reusable UI parts that get their data from inputs | `core/models`, `shared`       |
| `layout`      | The fixed left column                                   | `core`, `shared`, `layout`    |
| `features/*`  | One folder per page, with its sections inside           | `core`, `shared`, same folder |

- ESLint (`eslint-plugin-boundaries`) fails on an import that crosses a layer. Only `app.ts`, `app.config.ts` and
  `app.routes.ts` connect everything.
- Across folders, import through `@core/*`, `@shared/*`, `@layout/*` and `@features/*`, never `../`.
- All text goes in `core/content`, once in German and once in English, both typed by `SiteContent`. Components get it
  from the abstract class `ContentRepository`, so that a backend can replace the files later.
- The address decides the language: German at `/`, English under `/en`.
- The build saves every page as ready HTML, so code must also run without a browser. Use browser APIs only inside
  `afterNextRender`.

## Code rules

- One file does one thing and is named after it. No `utils.ts` or `helpers.ts`.
- A component has its own folder with `name.ts`, `name.html`, `name.css` and `name.spec.ts`, without a `.component`
  ending. It uses `OnPush` and `inject()`, and members only the template needs are `protected`.
- Components only show data. Calculations are plain functions with their own tests.
- No text in templates and no colour values outside `styles/tokens.css`.
- No `any`. Create shared code when a second place needs it, not before.
- Comments explain why, not what.
- Every page works with the keyboard, respects reduced motion and has readable contrast.

## Git

- Never push without Ahmad's explicit confirmation, each time. This also covers opening or merging pull requests and
  deploying. An earlier yes does not cover the next push.
- Always work locally in this checkout. No worktrees, cloud sessions or edits made directly on GitHub.
- Never push to `main`. Work on a branch, open a pull request, and merge only with green checks.
- Pull request titles use Conventional Commits, e.g. `feat: add experience section`.
