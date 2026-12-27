# Panha website, professional design

A Vite + React + TypeScript build of [panhacare.com](https://www.panhacare.com) in a calm, professional design with 3D scenes, with Tailwind CSS v4, shadcn/ui and dynamic routing.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build in dist/
```

## Routing

Routes are declared in `src/App.tsx`. Four of them are dynamic and render from `src/data`:

| Route | Renders | Data |
| --- | --- | --- |
| `/:slug` | Support topic or buddy/therapist profile | `landing-pages.json`, `buddies.json`, `therapists.json` |
| `/counselling-in/:city` | City page | `landing-pages.json` |
| `/for-organizations/:segment` | Organisation page | `organizations.ts` |
| `/videos/:slug` | Video story | `videos.ts` |

Add an entry to a data file and its page exists. New topic pages also need a title and description in `seo.json`.

## Where things are

- `src/professional` holds the design: home page, lists, profiles, the look of every inner page, artwork and styles.
- `src/shared/content.ts` holds the words of the home page, `src/directory/content.ts` those of the lists and `src/profile/content.ts` those of the profiles.
- `public/media-avatars/small` holds 560 px portraits for the lists, named after the slug. Without one, the list shows the original photo.
- `src/data` holds buddies, therapists, support topics, partner pages, blog and videos.
- `/classic` keeps the previous home page.

## Inner pages

About, partners, topics, cities, FAQ, blog, videos, contact and the legal pages are written once, in `src/pages`, with the building blocks of `src/site`:

- `blocks.tsx` has the blocks: `Opening`, `Section`, `Points`, `Figures`, `Table`, `Cards` and so on.
- `forms.tsx` has the demo request and the contact form.
- `art.ts` lists the pictures a page can ask for by name.

How they look comes from `src/professional`: `blocks.css` styles the blocks, and `kit.tsx` brings the frame, the pictures, the buttons and the closing scene.

## Deploying

The site runs on Cloudflare Workers static assets, configured in `wrangler.jsonc`:

```bash
npm run build && npx wrangler deploy
```

Wrangler reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from the environment. Never commit them.

## Backend

The site has no backend. Two forms post JSON and show an error until an API answers:

- Newsletter: `POST /api/subscribe`
- Demo request: `POST /api/contact`

Set `VITE_API_URL` if the API lives on another origin. Booking hands over to the Panha app, because sign-in and payment need a server.
