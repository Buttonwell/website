# Buttonwell

[Buttonwell](https://buttonwell.net) is Gabby Welson’s independent app studio. Astro builds the static files for a Cloudflare Worker.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Publishing

Run `npm ci` with Node.js 24. On a new machine, connect Alchemy to the Cloudflare account that owns `buttonwell.net` with `npx alchemy profile edit --add cloudflare`.

```sh
npm run deploy -- --dry-run
npm run deploy
```

Publishing is manual. Both commands rebuild the site. The first previews the changes and the second publishes `dist/`. Alchemy keeps deployment state in the separate `buttonwell-state-store` Worker.

`alchemy.run.ts` attaches the existing domain to the `buttonwell` Worker, enables HTTPS, and redirects `www` to the root domain with the path and query intact. The site has no public `workers.dev` URL.

Alchemy beta.88 needs Effect 4.2 while its pinned Distilled SDK declares 4.1. The npm override keeps both on one copy of Effect. Revisit it when upgrading Alchemy.

## Editing the site

- `src/data/site.ts` holds the studio copy, project descriptions, and links.
- `src/components/Home.astro` lays out the page and adds the paper texture.
- `src/components/Mark.astro` draws the lettering in two SVGs that stack on phones.
- `src/components/Cats.astro` draws Nori, Kimchi, and the runaway button.
- `src/layouts/Base.astro` defines the shared colors, Karla Bold, and page metadata.
- `astro.config.mjs` sets the domain used for deployment, canonical URLs, and social previews.
- `public/` contains the favicon, 1200 × 630 sharing image, and licensed font.

After visual changes, check both landscape and portrait layouts and refresh the sharing image if needed.
