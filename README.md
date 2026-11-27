[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Barkie303/black-friday-deal-finder-01-v1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Barkie303/black-friday-deal-finder-01-v1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Black Friday deals, checked live

A static deal-finder site for make.fun's `black-friday-deal-finder-01` bounty: 48 real Black Friday and Cyber Monday deals from Amazon, Walmart, Best Buy and Target, each with its product, store, store link, sale price, usual price, discount, check time and source — plus an honest signal (new low / strong deal / routine sale) with the evidence behind it.

## How the deals were verified

Every price was checked live on Friday 27 November 2026 (Black Friday itself) against the store or the deals source named on the deal: 9to5Mac, MacRumors, Popular Science, 9to5Toys, DealNews, svrdeals, 2ndshift.gg, Siliconera, Mama Cheaps and Passion for Savings, plus the stores' own Black Friday sale pages. No product, store, price or link was listed that no store or deals source showed. Discounts are computed from the two prices, so they always add up; where Best Buy lists a "comparable value" instead of a past price, the deal says so plainly.

## The site

- `app/` — plain static files, no build step, no network loads: `index.html`, `style.css`, `main.js` (routing + controls), `views.js` (rendering), `filters.js` (search/filter/sort), `data.js` (the 48 deals).
- Search, filters by category, store and minimum discount, and sorting (biggest % off, most dollars saved, lowest price, A–Z) — all working, all client-side.
- A detail page per deal (`#/deal/<id>`) with the full evidence, and a responsive layout that works on a phone.
- `main.ts` copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## Run it

```sh
node serve.ts   # serves app/ on http://localhost:8080
```

Or build the submission output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
