# Buttonwell

[Buttonwell](https://www.snowybagel.com) is Gabby Welson’s independent app studio. The homepage is a static Astro site deployed on Vercel.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Editing the site

- `src/data/site.ts` holds the studio copy, project descriptions, and links.
- `src/components/Home.astro` lays out the page and adds the paper texture.
- `src/components/Mark.astro` draws the lettering in two SVGs that stack on phones.
- `src/components/Cats.astro` draws Nori, Kimchi, and the runaway button.
- `src/layouts/Base.astro` defines the shared colors, Karla Bold, and page metadata.
- `astro.config.mjs` sets the production origin used for canonical and social URLs.
- `public/` contains the favicon, 1200 × 630 sharing image, and licensed font.

After visual changes, check both landscape and portrait layouts and refresh the sharing image if needed.
