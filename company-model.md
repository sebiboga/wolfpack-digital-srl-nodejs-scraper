# Company Model — Peviitor Core Schema

| Field | Type | Required | Allowed Values | Description |
|-------|------|----------|----------------|-------------|
| `id` | string | yes | | CIF/CUI |
| `company` | string | yes | | Official company name |
| `brand` | string | no | | Marketing brand name |
| `group` | string | no | | Corporate group |
| `status` | string | no | activ, suspendat, inactiv, radiat | Business status |
| `location` | array | no | | Office locations |
| `website` | array | no | | Company website URLs |
| `career` | array | no | | Career page URLs |
| `lastScraped` | string | no | | ISO date of last scrape |
| `scraperFile` | string | no | | Link to GitHub Actions workflow |
