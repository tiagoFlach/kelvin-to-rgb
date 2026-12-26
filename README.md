# Kelvin to RGB

Convert a color temperature in Kelvin into RGB, HEX and HSL, and preview the color.

**Live:** https://tiagoflach.github.io/kelvin-to-rgb/

## Features

- Color temperature from 1000 K to 15000 K, with slider, number input and animation
- Brightness from 0% to 200% (above 100% the color is mixed towards white)
- RGB, HEX and HSL values
- Full screen preview
- Presets for common light sources (candle, incandescent, daylight, screens…)
- Light and dark theme
- Available in English, Portuguese, Spanish, French and German (picked from the browser language, can be changed in the menu)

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

| Script              | What it does            |
| ------------------- | ----------------------- |
| `npm run dev`       | Development server      |
| `npm run build`     | Static export to `out/` |
| `npm run lint`      | ESLint                  |
| `npm run typecheck` | TypeScript type check   |
| `npm test`          | Unit tests (Vitest)     |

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

Texts live in [`src/i18n/messages`](src/i18n/messages), one file per language.
`en.ts` defines the keys; the other files are type-checked against it, and a
test checks that every language has every key and the same placeholders. To add
a language, create its file and register it in
[`src/i18n/config.ts`](src/i18n/config.ts).
