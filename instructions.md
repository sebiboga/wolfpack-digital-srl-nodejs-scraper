# Wolfpack Digital Scraper — Instructions

## Workflow

1. **Scheduled scrape** — GitHub Actions rulează zilnic la 6 AM (`scrape.yml`)
2. **Validation** — Verifică compania în ANAF (activă), existentă în Peviitor
3. **Fetch** — Extrage job-urile din API: `GET /api/v1/jobs`
4. **Transform** — Mapează la modelul Peviitor (url, title, company, cif, location, tags, workmode, date, status)
5. **Upsert** — Trimite datele în SOLR (job core + company core)
6. **Verify** — Validare periodică a URL-urilor (404 cleanup)

## API Endpoint

- **Base**: `https://wd-admin-prod.herokuapp.com/api/v1/`
- **Jobs**: `GET /api/v1/jobs` → array de job-uri
- **Format**: Array de obiecte cu câmpuri: `id`, `title`, `slug`, `location`, `type`, `skills`

## Company Validation

- **CIF**: 33986230
- **ANAF**: `https://demoanaf.ro/api/company/33986230`
- **Search**: `https://demoanaf.ro/api/search?q=Wolfpack%20Digital`

## Location

- Default: Cluj-Napoca (fixed, sediul social al companiei)

## How to Update

1. Modify `index.js` for scraping logic changes
2. Update `COMPANY_CIF` if company changes
3. After changes, run: `npm run test:unit`
