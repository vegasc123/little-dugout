# Little Dugout

Baseball gear for kids that the customer designs: a jersey, a baseball cap and an engraved baseball.

**Live site:** https://www.littledugout.com

## What it does today

- Shop section: each piece is a flippable baseball player card with a Design it button.
- A showroom rack below the designer: the three pieces hang on a rail and slide into place one at a time; each opens its player card.
- Three products, each with its own designer.
  - **Jersey:** name on the back, number on the front and back in four lettering styles (Varsity is Dugout Varsity, the store's own font, built to match the logo) (or the customer's own name and number artwork), each one draggable and resizable inside a print area that keeps clear of the collar, buttons and sleeves, plus the customer's own logo placed anywhere.
  - **Cap:** 1010 Hats youth 5-panel, black with white rope or blue, with the customer's logo on the front panel.
  - **Ball:** engraved text or the customer's own artwork.
- Logo upload with checks: PNG only, up to 10 MB, and a warning when the image is under 1000 px.
- Front/back preview of the jersey that the customer can rotate.
- Bag with quantities and subtotal, kept in the browser so it survives a reload.
- Brand: the Little Dugout logo in the header, hero, showroom wall and footer (`img/logo.svg`, and `img/logo-reverse.svg` for dark backgrounds), an LD favicon and a link-sharing image.
- English by default with a Spanish switch; the choice is remembered.
- Contact form for custom requests and an Instagram section with embedded reels.

## How it is built

- `index.html`: the whole storefront in plain HTML, CSS and JavaScript, with no framework.
- `api/upload.js`: a Vercel Function that gives the browser a short-lived token, so a customer's PNG goes straight to Vercel Blob storage.
- `api/designs.js`: a Vercel Function that checks a design and saves it in a Postgres database (Neon), and reads it back by id.
- `lib/design.js`: the rules a design must pass before it is saved.
- `api/subscribe.js`: saves newsletter emails in the `subscribers` table of the same database.
- `size-guide.html`, `shipping.html`, `returns.html`, `terms.html`, `privacy.html`: help and policy pages, each with an English and a Spanish block. `shipping.html` repeats the prices in `lib/shipping.js`; change both.
- Sizes live in `JERSEY_SIZES` and `TEE_SIZES` in `lib/catalog.js` and in `app.js`, and are described in `size-guide.html`; change all three.
- Garments: jersey Champro BST72 youth (navy/white); tees Rabbit Skins 3321 (2T to 5/6) and LAT 6101 (YS to YXL).
- `fonts/dugout-varsity.woff2`: Dugout Varsity, the custom block lettering (A–Z, 0–9, Ñ, Á É Í Ó Ú Ü, & . - '). `tools/build-dugout-varsity.py` rebuilds it (Python: shapely, fontTools, brotli).
- `vendor/blob-client.js`: the browser upload helper, bundled from `src/blob-client.js` with `npm run build:vendor`.

The repository is connected to Vercel, so every change merged into `main` is published automatically.
Storage keys live only in the Vercel project settings (`BLOB_READ_WRITE_TOKEN`, `DATABASE_URL`); they are never in this repository.

## Not built yet

It does not take payments or create orders yet. Prices are placeholders.
Uploads are open to any visitor (PNG only, up to 10 MB each), with no rate limit yet.

## Roadmap

| Phase | Goal | Status |
| --- | --- | --- |
| 0 | Repository on GitHub with automatic deploys on Vercel | Done |
| 1 | Prices, persistent bag, English/Spanish, contact form | Done |
| 2 | Save designs and uploaded logos | Done |
| 3 | Payments | Next |
| 4 | Private order dashboard | Planned |
| 5 | Order and shipping emails | Planned |
| 6 | Marketing: newsletter, discount codes, analytics | Planned |
| 7 | Go live: real payments, policies, custom domain | Planned |

## Payments (Stripe)

Checkout uses Stripe's own payment page. The card never touches this site.

- `api/checkout.js` receives the bag, re-prices it from `lib/catalog.js` and opens a Stripe Checkout page.
- Orders with custom pieces are only **authorized** (hold on the card); capture the payment in the Stripe Dashboard after reviewing the design (within 7 days). Ready-made tees are charged right away.
- `api/webhook.js` saves each order in the `orders` table (same database as the designs).
- Shipping is a placeholder table in `lib/shipping.js` (US only).

Vercel → Settings → Environment Variables (start with Stripe **test** keys):

| Name | Value |
| --- | --- |
| `STRIPE_SECRET_KEY` | `sk_test_…` (later `sk_live_…`) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` from the webhook endpoint `https://<site>/api/webhook` (events: `checkout.session.completed`, `payment_intent.succeeded`) |
| `SITE_URL` | optional, e.g. `https://www.littledugout.com` |
| `STRIPE_TAX` | optional, `1` turns on automatic tax (set up Stripe Tax first) |

Prices live in `lib/catalog.js` (server, the real ones) and in `CAT` / `TEES` in `index.html` (what the page shows). Change both.
