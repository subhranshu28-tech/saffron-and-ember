# Saffron & Ember

A warm, modern restaurant website demo for a fictional contemporary Indian fire kitchen on Lavelle Road, Bengaluru.

> **Demo notice:** Saffron & Ember is a fictional restaurant. The name, address, phone/WhatsApp number, opening hours, menu, prices and reviews are placeholder content for demonstration. See [Photo credits](public/credits.html) for the Unsplash photography used.

## What’s included

- **Hero** — clear reservation CTA, live “open now” status in IST and guest rating.
- **Menu preview** — six dishes with category filters, add-to-order steppers and a tasting-menu callout.
- **Reviews** — rating summary and three guest reviews.
- **Visit** — dine-in photo, address with Google Maps directions, opening hours with today highlighted, call tile and private dining note.
- **Final booking CTA & footer** — reserve, order on WhatsApp and contact details.
- **Working demo flows**
  - Choose dishes, adjust quantities, switch pickup/delivery and send the order via a pre-filled WhatsApp message. Cart persists in `localStorage` for the visit.
  - Booking form with validation and confirmation summary that prepares a WhatsApp table request.
  - Both flows are front-end only — no payment is taken and nothing is sent without the visitor opening WhatsApp.
- **Mobile-first responsive layout**, sticky header with mobile navigation, accessible dialogs (focus trap, Escape to close, scroll lock) and reduced-motion support.
- **Self-hosted fonts** (Fraunces & Manrope via Fontsource) and locally optimised WebP photography.

## Stack

- React 19 + TypeScript 5.9
- Vite 8
- Vitest + Testing Library
- pnpm

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:5173/saffron-and-ember/
pnpm test       # unit and UI flow tests
pnpm build      # production build in dist/
pnpm preview    # preview the production build
```

## Make it your restaurant

Everything editable lives in [`src/data/restaurant.ts`](src/data/restaurant.ts):

| What to change | Where |
| --- | --- |
| Name, cuisine, tagline, phone, WhatsApp, address, Maps link | `restaurant` |
| Opening hours (minutes from midnight, IST) | `hours` — drives the live open/closed status and today highlight |
| Menu categories, dishes, prices, badges, images | `categories`, `dishes` |
| Reviews and rating summary | `reviews`, `ratingSummary` |
| Booking slots, guest limit, occasions | `bookingSlots`, `maxGuests`, `occasionOptions` |
| Delivery fee / area text | `src/lib/order.ts` (`DELIVERY_FEE`, `DELIVERY_AREA`) |

Replace the photos in `public/images/` (keeping the same filenames) or update each `image` path in `restaurant.ts`, then update the photo list in `public/credits.html`.

The brand palette, typography and spacing tokens are defined at the top of [`src/styles.css`](src/styles.css) (`:root` variables).

## Deployment (GitHub Pages)

The site is published to the `gh-pages` branch by [`scripts/publish-pages.sh`](scripts/publish-pages.sh):

```bash
pnpm deploy
```

The script runs `pnpm build`, commits `dist/` to a fresh `gh-pages` branch and force-pushes it to `origin`.

**First-time setup** (already done for this repo):

1. Create the GitHub repo and push `main`.
2. Run `pnpm deploy` once to create the `gh-pages` branch.
3. In **Settings → Pages**, set **Source** to **Deploy from a branch**, branch `gh-pages`, folder `/` — or via the API:
   ```bash
   gh api --method POST repos/<owner>/<repo>/pages \
     -f "source[branch]=gh-pages" -f "source[path]=/" -f build_type=legacy
   ```
4. Your site is available at `https://<owner>.github.io/<repo>/` after the Pages build finishes.

To publish updates, push the source to `main` and run `pnpm deploy` again (the GitHub Pages branch is build output only).

### Base path and custom domains

`vite.config.ts` sets the production base path from `VITE_BASE`, defaulting to `/saffron-and-ember/` for this repository’s GitHub Pages URL. Use the `asset()` helper from `src/data/restaurant.ts` for any public asset URLs so they respect the base path.

- **Different repo name:** update the default in `vite.config.ts` (or run `VITE_BASE=/new-repo-name/ pnpm deploy`).
- **Custom domain or user site (`<owner>.github.io`):** run `VITE_BASE=/ pnpm deploy` (add a `CNAME` file in `public/` for a custom domain).

## Project structure

```text
src/
  App.tsx               app state: cart, modals, reveal-on-scroll
  styles.css            design tokens, components, responsive rules
  components/           Header, Hero, MenuSection, Reviews, Visit, FinalCta, BookingModal, OrderDrawer, icons
  data/restaurant.ts    single source of truth for restaurant content
  hooks/useReveal.ts    IntersectionObserver scroll reveal
  lib/hours.ts          IST open-status and time formatting helpers
  lib/order.ts          cart totals, validation, WhatsApp message builders
  lib/useModal.ts       focus trap, Escape-to-close, scroll lock
  main.tsx              entry point + font imports
public/
  images/               optimised WebP food & interior photography
  credits.html          photo credits
  favicon.svg
test/                   Vitest + Testing Library tests
scripts/publish-pages.sh  builds and publishes dist/ to the gh-pages branch
```

## Taking it to production

The booking and ordering flows are designed to be swapped for a real backend or service. To go live with real reservations, connect the form to a booking provider (or your own endpoint) instead of — or in addition to — the WhatsApp deep link, and replace the demo WhatsApp number and menu/pricing content in `src/data/restaurant.ts`.

## Credits

- Photography: [Unsplash](https://unsplash.com/license) (Unsplash License). Individual photo IDs are listed in [`public/credits.html`](public/credits.html).
- Fonts: [Fraunces](https://fontsource.org/fonts/fraunces) and [Manrope](https://fontsource.org/fonts/manrope) via Fontsource (SIL Open Font License).
