# nusantara-stats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ipaludhi/nusantara-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ipaludhi/nusantara-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nusantara Stats — Indonesia in numbers, 2012–2024. An independent national statistics site: population, economy, health, education and connectivity, every figure with its source and year.

All figures come from the World Bank's World Development Indicators for Indonesia, fetched from the Bank's public API in November 2026 and embedded in the site's own files, so the site works with no network request at all. Nothing is estimated: where the source has a gap (literacy is published only for some years; CO2 per capita has no values in this window) the site says so instead of filling it in.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. The site is plain static files under `app/` — no build step, no framework, no network. Pages are hash routes (`#/`, `#/population`, `#/economy`, `#/health`, `#/education`, `#/connectivity`, `#/sources`); the year-range buttons and indicator switchers on each page really re-render the charts, and every data table opens from the page itself.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with make.fun's vendored library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=amber-stork-98&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
