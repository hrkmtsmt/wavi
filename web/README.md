# Wavi website

The homepage for Wavi, built with [Astro](https://astro.build/) and React components. Every page is static HTML: no component uses a `client:` directive. The only JavaScript is two small inline scripts in `src/layouts/Page.astro` for the light/dark toggle, `src/analytics.ts` for Google Analytics and its consent, `src/demo.ts` for the app window in the hero and `src/race.ts` for the two drawings that play step by step.

- Japanese at `/`, English at `/en/`. All wording is in `src/i18n.ts`.
- Light and dark follow the OS until the visitor picks one with the header toggle; the choice is kept in `localStorage`. The app window in the hero follows the same choice.
- The favicons (`/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`) and the social preview images (`/og.png`, and `/en/og.png` in English) are drawn at build time by `src/images.ts`, with satori and sharp: the icon from the `Logo` component, and the previews from the same wording and sample file as the hero.
- The sections answer a visitor's questions in order; `src/components/Home.tsx` lists them. Everything is left-aligned and monotone; the green of a finished copy is the only color.
- The look comes from hrkmtsmt's own UI in [archive.hrkmtsmt.me](https://github.com/hrkmtsmt/archive.hrkmtsmt.me/tree/main/frontend/app/components) (Card, LinkButton, headings, footer), rewritten here in plain CSS and with black as the primary color. The app window keeps the app's look.
- Visitors can edit and copy in the hero's app window. It counts bytes and lines the way the app does (`src/statistics.ts`), and it neither sends nor stores what is typed, so a reload starts over.
- The steps to a copy, and the editor that loses its parts, each play once when they come into view (`src/race.ts`). With reduced motion, or without JavaScript, the page shows the last step.
- The two download buttons have their own ids, `download-top` and `download-bottom`, which Google Analytics receives as `link_id` with the `download` event that `src/analytics.ts` sends. Its [automatic `file_download` event](https://support.google.com/analytics/answer/9216061) doesn't cover `.dmg`. The lines under each say what the app runs on; keep them true to what `release.yml` builds, which is Apple silicon only today.
- Google Analytics loads only on the production domain. In the EEA, the UK and Switzerland, and when the country is unknown, it waits until the visitor allows it; the country comes from Cloudflare's `/cdn-cgi/trace`. On localhost that is missing, so the question shows there, though nothing is ever measured. The choice is kept in `localStorage` and can be changed on the privacy page.
- The privacy policy is at `/privacy/` and `/en/privacy/`. Update it, and its date, whenever the site starts to load, store or send something else.

## Develop

Run these in this folder (`web/`). The Node version is in `.node-version`.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npx astro check  # type check
npm test         # component tests
```

Each component is one file in `src/components/`, and its tests sit at the end of the same file in an `if (import.meta.vitest)` block ([Vitest in-source testing](https://vitest.dev/guide/in-source)). They render the component into jsdom with Testing Library. The build defines `import.meta.vitest` as `undefined` (`astro.config.mjs`), so the tests never reach the site.

## Deploy

`.github/workflows/web.yml` type-checks, tests and builds the site on every pull request that touches `web/`, and on `main` deploys `dist/` to Cloudflare Workers static assets at https://wavi.hrkmtsmt.dev (`wrangler.jsonc`, a Workers custom domain on the `hrkmtsmt.dev` zone). The first deploy creates the domain's DNS record and certificate.

The workflow needs two repository secrets: `CLOUDFLARE_API_TOKEN`, a token allowed to deploy Workers and their custom domains, and `CLOUDFLARE_ACCOUNT_ID`.

To deploy by hand from this folder after `npm run build`: `npx wrangler@4.168.0 deploy`.

Redirecting `/` by the browser's language is planned as a Cloudflare redirect rule on `http.request.accepted_languages`.
