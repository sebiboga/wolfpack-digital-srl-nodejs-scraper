import fetch from "node-fetch";
import fs from "fs";

const TIMEOUT = 15000;

const EXPIRED_KEYWORDS = [
  "sorry, this position is no longer available",
  "position is no longer available",
  "job is no longer available",
  "this vacancy is no longer available",
  "no longer accepting applications",
  "this position has been filled",
  "job expired"
];

async function checkJobUrl(url) {
  try {
    const res = await fetch(url, {
      method: "GET",
      timeout: TIMEOUT,
      headers: { "User-Agent": "job_seeker_ro_spider" }
    });

    if (res.status === 404) return { url, status: 404, valid: false, reason: "HTTP 404" };
    if (!res.ok) return { url, status: res.status, valid: true, reason: `HTTP ${res.status} (treated as valid)` };

    const text = await res.text();
    const lower = text.toLowerCase();

    for (const keyword of EXPIRED_KEYWORDS) {
      if (lower.includes(keyword)) {
        return { url, status: 200, valid: false, reason: `Keyword match: "${keyword}"` };
      }
    }

    return { url, status: 200, valid: true, reason: "Content OK" };
  } catch (err) {
    return { url, status: 0, valid: false, reason: err.message };
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--url")) {
    const urlIdx = args.indexOf("--url") + 1;
    const url = args[urlIdx];
    if (!url) { console.error("Provide URL"); process.exit(1); }
    const result = await checkJobUrl(url);
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.valid ? 0 : 1);
  }

  if (args.includes("--urls")) {
    const idx = args.indexOf("--urls") + 1;
    const urls = args.slice(idx).filter(a => !a.startsWith("--"));
    const results = await Promise.all(urls.map(checkJobUrl));
    console.log(JSON.stringify(results, null, 2));
    const allValid = results.every(r => r.valid);
    process.exit(allValid ? 0 : 1);
  }

  if (args.includes("--file")) {
    const idx = args.indexOf("--file") + 1;
    const filePath = args[idx];
    if (!filePath || !fs.existsSync(filePath)) {
      console.error("File not found"); process.exit(1);
    }
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const jobs = data.jobs || data;
    const results = await Promise.all(jobs.map(j => checkJobUrl(j.url || j)));
    console.log(JSON.stringify(results, null, 2));
    const allValid = results.every(r => r.valid);
    process.exit(allValid ? 0 : 1);
  }

  const cif = args[0];
  if (!cif) {
    console.log("Usage:");
    console.log("  node validate-jobs.js <CIF>");
    console.log("  node validate-jobs.js --url <url>");
    console.log("  node validate-jobs.js --urls <url1> <url2>...");
    console.log("  node validate-jobs.js --file <file.json>");
    process.exit(1);
  }

  const SOLR_URL = "https://solr.peviitor.ro/solr/job/select";
  const AUTH = process.env.SOLR_AUTH;
  if (!AUTH) throw new Error("SOLR_AUTH not set in environment");

  const params = new URLSearchParams({ q: `cif:${cif}`, rows: 100, wt: "json" });
  const res = await fetch(`${SOLR_URL}?${params}`, {
    headers: {
      "Authorization": "Basic " + Buffer.from(AUTH).toString("base64"),
      "User-Agent": "job_seeker_ro_spider"
    }
  });

  if (!res.ok) throw new Error(`SOLR query error: ${res.status}`);
  const data = await res.json();
  const jobs = data.response.docs || [];

  console.log(`Found ${jobs.length} jobs in SOLR for CIF ${cif}\n`);

  const results = await Promise.all(jobs.map(j => checkJobUrl(j.url)));

  const valid = results.filter(r => r.valid);
  const invalid = results.filter(r => !r.valid);

  console.log(`\nResults: ${valid.length} valid, ${invalid.length} invalid\n`);

  if (invalid.length > 0) {
    console.log("Invalid URLs:");
    invalid.forEach(r => console.log(`  ❌ ${r.reason} - ${r.url}`));
  }

  process.exit(invalid.length > 0 ? 1 : 0);
}

main().catch(e => { console.error(e.message); process.exit(1); });
