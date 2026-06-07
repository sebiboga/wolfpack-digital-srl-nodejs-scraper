# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by emailing sebi.boga@gmail.com.

Please do not create a public GitHub issue for security vulnerabilities.

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.0.x   | ✅ |

## Security Measures

- `SOLR_AUTH` is stored as GitHub Secret, never committed
- `.env.local` is gitignored
- All API calls use `job_seeker_ro_spider` User-Agent
