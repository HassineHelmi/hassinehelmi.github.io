# Helmi Hassine — Portfolio

Personal portfolio at [hassinehelmi.github.io](https://hassinehelmi.github.io): a single page built with Next.js 15 (static export), React 19, Tailwind CSS v4 and [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs).

## Develop

```bash
yarn install
yarn dev     # http://localhost:3000
yarn lint
yarn build   # static site in ./out
```

Pushes to `main` are built and deployed to GitHub Pages by `.github/workflows/nextjs.yml`.

## Layout

- `src/app/` — root layout (fonts, metadata), page and global styles.
- `src/components/` — page sections (`hero`, `work`, `services`, `experience`, `about`, `contact`) and shared pieces in `ui.tsx`.
- `src/components/liquid-glass/` — the Liquid Glass components this site uses, copied verbatim from the kit (MIT). Unused components were removed; to add one, copy its files from [the kit's repository](https://github.com/bilalgursen/liquid-glass).
- `src/common/{en,fr}.json` — all copy, in English and French. In project copy, `**word**` marks a highlighted keyword.
- `src/data/data.ts` — contact details, project assets and tech stacks.

## Images

Images live in `public/img/` as WebP at three widths, `<name>-640.webp`, `<name>-1080.webp` and `<name>-1920.webp`, and are referenced as `/img/<name>.webp`. `src/lib/image-loader.ts` lets `next/image` pick the right width for each screen. When adding a screenshot, export those three widths (or fewer, and add the name to `MAX` in the loader).
