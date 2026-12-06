# Disney 2.0 (portfolio clone)

A Disney+-style movie browser built with Next.js 15 (App Router), Tailwind CSS
and shadcn/ui. Movie data comes from [TMDB](https://www.themoviedb.org/).

Live: https://portfolio-disney-clone.vercel.app

## Setup

```bash
cp .env.example .env.local   # add your TMDB token
npm install
npm run dev
```

| Variable | Required | Purpose |
|---|---|---|
| `TMDB_API_KEY` | yes | TMDB v4 read access token |

## Notes for keeping it cheap on Vercel Hobby

- `images.unoptimized` is on: images load straight from TMDB at a fixed size
  (`w500` cards, `w1280` banner), so the project uses **no** Vercel Image
  Optimization transformations.
- TMDB lists are cached for a day.
- `robots.txt` keeps crawlers off `/search` and `/genre`.

## Scripts

`npm run dev` · `npm run build` · `npm run start` · `npm run lint`
