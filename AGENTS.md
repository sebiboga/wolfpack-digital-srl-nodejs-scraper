# AGENTS.md — Wolfpack Digital Scraper

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run scrape` | Run full scraper |
| `npm run scrape -- --test` | Test mode (single page/fetch) |
| `npm run test:unit` | Run unit tests |
| `npm run test:integration` | Run integration tests |
| `npm run test:e2e` | Run end-to-end tests |
| `node demoanaf.js <cif>` | Query ANAF for company data |
| `node solr.js <cif>` | Verify jobs in SOLR |

## Key Files

- `index.js` — Main scraper logic
- `company.js` — Company validation
- `solr.js` — SOLR operations
- `src/anaf.js` — ANAF API client

## Company Configuration

- CIF: 33986230
- Brand: Wolfpack Digital
- ANAF: WOLFPACK DIGITAL S.R.L.
- API: https://wd-admin-prod.herokuapp.com/api/v1/jobs
- Location: Cluj-Napoca

## Before Committing

1. Run `npm run test:unit`
2. Verify no data files are staged (*.json)
3. Verify `.env.local` is NOT staged
