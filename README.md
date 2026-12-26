# Kelvin to RGB

Convert a color temperature in Kelvin into RGB, HEX and HSL, and preview the color.

**Live:** https://tiagoflach.github.io/kelvin-to-rgb/

## Features

- Color temperature from 1000 K to 15000 K, with slider, number input and animation
- Brightness from 0% to 200% (above 100% the color is mixed towards white)
- RGB, HEX and HSL values
- Full screen preview
- Presets for common light sources (candle, incandescent, daylight, screens…)
- Chart of RGB, HEX and HSL values from 1000 K to 15000 K
- Light and dark theme
- Available in English, Portuguese, Spanish, French and German (one address per language, such as `/pt/`; the page suggests the browser language)

## How the conversion works

The color is approximated with the algorithm by
[Tanner Helland](https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html),
a curve fit of black-body radiation data. It is valid between 1000 K and
40000 K; values outside that range are clamped. See
[`src/lib/functions.ts`](src/lib/functions.ts).

## Development

Requires Node.js 22.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                 | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Development server                           |
| `npm run build`        | Static export to `out/`                      |
| `npm run lint`         | ESLint                                       |
| `npm run typecheck`    | TypeScript type check                        |
| `npm test`             | Unit tests (Vitest)                          |
| `npm run check:search` | Search engine checks on `out/` (build first) |

## Stack

[Next.js](https://nextjs.org) (static export), React, Tailwind CSS,
[shadcn/ui](https://ui.shadcn.com) and [Motion](https://motion.dev).

## Claude Code skills

[`.claude/skills`](.claude/skills) has the front-end design and UX review
skills used on this page. Claude Code loads them automatically.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
([workflow](.github/workflows/nextjs.yml)). In the repository settings,
**Pages → Source** must be set to **GitHub Actions**.

## Translations

Interface texts live in [`src/i18n/messages`](src/i18n/messages). The page title,
description and longer texts live in [`src/i18n/content`](src/i18n/content).
Each folder has one file per language.
`en.ts` defines the keys; the other files are type-checked against it, and a
test checks that every language has every key and the same placeholders. To add
a language, create its file in both folders and register it in
[`src/i18n/config.ts`](src/i18n/config.ts) and
[`src/i18n/content/index.ts`](src/i18n/content/index.ts).

## Search engines

Each language has its own page, linked to the others with `hreflang` and listed
in `sitemap.xml`. The public address is set in
[`src/lib/site.ts`](src/lib/site.ts); change it there when using another domain.

[`seo/site.test.ts`](seo/site.test.ts) checks that Google can open, read and
index every page. It runs on the build in every pull request, and on the
published site after each deploy and once a day
([workflow](.github/workflows/search-check.yml)). It cannot tell whether Google
has indexed the site; Google Search Console shows that. To register the site
there, put the code of its HTML tag in `googleVerification`, in
[`src/lib/site.ts`](src/lib/site.ts).
