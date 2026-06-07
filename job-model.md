# Job Model — Peviitor Core Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `url` | string | yes | Job listing URL |
| `title` | string | yes | Job title |
| `company` | string | yes | Company name (uppercase) |
| `cif` | string | yes | Company CIF/CUI |
| `location` | array | no | Job locations (cities) |
| `tags` | array | no | Skill tags (lowercase) |
| `workmode` | string | no | remote, on-site, hybrid |
| `date` | string | yes | ISO timestamp |
| `status` | string | yes | scraped, expired, etc. |
