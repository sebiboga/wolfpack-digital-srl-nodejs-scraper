# job_seeker_ro_spider — Wolfpack Digital Careers Scraper

[![WebScraper Wolfpack Digital to Peviitor](https://github.com/sebiboga/wolfpack-digital-srl-nodejs-scraper/actions/workflows/scrape.yml/badge.svg)](https://github.com/sebiboga/wolfpack-digital-srl-nodejs-scraper/actions/workflows/scrape.yml)
[![Automation Tests](https://github.com/sebiboga/wolfpack-digital-srl-nodejs-scraper/actions/workflows/test.yml/badge.svg)](https://github.com/sebiboga/wolfpack-digital-srl-nodejs-scraper/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/javascript-ESM-F7DF1E?logo=javascript&logoColor=black)](https://ecma-international.org/)
[![Node.js](https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

**job_seeker_ro_spider** — un scraper pentru job-urile Wolfpack Digital din România. Extrage anunțurile de pe [Wolfpack Digital Careers](https://www.wolfpack-digital.com/jobs) și le publică în [peviitor.ro](https://peviitor.ro) prin API-ul SOLR.

## Overview

Proiectul automatizează colectarea zilnică a job-urilor Wolfpack Digital din România, menținând board-ul peviitor.ro la zi cu cele mai recente oportunități de carieră.

## Features

- Extrage job-uri din API-ul Wolfpack Digital Careers
- Validează compania via ANAF (CUI, status activ/inactiv, adresă completă)
- Cross-validează cu Peviitor API
- Stochează în SOLR (job core + company core)
- GitHub Actions: scrape zilnic + testare automată (unit, integration, e2e)
- Teste SOLR condiționale — auto-skip când `SOLR_AUTH` nu e setat
- Se identifică prin User-Agent: `job_seeker_ro_spider`

## Project Structure

```
├── index.js           # Main scraper entry point
├── company.js         # Company validation via ANAF + Peviitor + SOLR
├── demoanaf.js        # CLI wrapper for src/anaf.js
├── solr.js            # SOLR operations module
├── validate-jobs.js   # Job URL validator + expired job remover
├── src/
│   └── anaf.js        # ANAF API core module
├── tests/
│   ├── unit/          # Unit tests (Jest)
│   ├── integration/   # Integration tests
│   ├── e2e/           # End-to-end tests
│   └── validate-wolfpack-jobs.js  # Job URL validator for Wolfpack
├── .github/
│   └── workflows/
│       ├── scrape.yml  # Daily scraping workflow
│       ├── test.yml    # Automation tests workflow
│       └── deploy.yml  # GitHub Pages deploy
└── docs/              # GitHub Pages documentation
```

## Quick Start

```bash
# Install dependencies
npm install

# Set SOLR auth (optional for testing)
echo "your-solr-auth" > .env.local

# Run scraper
npm run scrape

# Run with test flag (single API call)
npm run scrape -- --test
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SOLR_AUTH` | Base64 credentials for SOLR | Yes (prod) |

## Company Info

| Field | Value |
|-------|-------|
| CIF | 33986230 |
| Company | WOLFPACK DIGITAL S.R.L. |
| Brand | Wolfpack Digital |
| Location | Cluj-Napoca |
| Website | https://www.wolfpack-digital.com |
| Careers | https://www.wolfpack-digital.com/jobs |

## License

MIT
