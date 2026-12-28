# Kwok Yew Weng – portfolio

My personal site: https://kywleon.github.io

Built with React, TypeScript and Vite, with plain CSS. English and Chinese.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Where things are

- `src/content/`: jobs, projects and tech stack. Each text has an `en` and a `zh` version; change both.
- `src/components/`: one file per section. The hero, story and contact texts are in their own components.
- `src/components/Reveal.tsx`: the slide-in effect. `src/components/Auction.tsx`: the mini auction.
- `src/i18n.tsx`: the language switch. Add `?lang=zh` or `?lang=en` to a link to open it in that language.
- `public/logos/`: tech logos from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org). To add one, drop in an SVG and add a line to `src/content/stack.ts`.

## Publish

```bash
npm run build
```

This type-checks the code and writes the finished site to `docs/`, including the page's HTML, so the text shows before any JavaScript runs. Commit `docs/` with your change and push to `main`; GitHub Pages serves that folder.
