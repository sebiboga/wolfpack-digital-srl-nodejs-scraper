import fetch from "node-fetch";
import fs from "fs";
import { fileURLToPath } from "url";
import { validateAndGetCompany } from "./company.js";
import { querySOLR, deleteJobByUrl, upsertJobs, upsertCompany } from "./solr.js";

const COMPANY_CIF = "33986230";
const TIMEOUT = 10000;
const COMPANY_LOCATION = "Cluj-Napoca";

let COMPANY_NAME = null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJobsFromAPI() {
  const url = "https://wd-admin-prod.herokuapp.com/api/v1/jobs";

  const res = await fetch(url, {
    headers: {
      "User-Agent": "job_seeker_ro_spider",
      "Accept": "application/json"
    }
  });

  if (!res.ok) {
    throw new Error(`Wolfpack API error: ${res.status}`);
  }

  const data = await res.json();
  return data;
}

function parseApiJobs(apiData) {
  const jobs = Array.isArray(apiData) ? apiData : (apiData.data || apiData.jobs || []);
  const total = jobs.length;

  return {
    jobs: jobs.map(job => {
      const title = job.title || job.name || job.position || "";
      const uid = job.id || job.uid || job.slug || "";
      const slug = job.slug || uid;
      const url = `https://www.wolfpack-digital.com/jobs/${slug}`;

      const location = [];
      if (job.location) {
        if (typeof job.location === "string") location.push(job.location);
        else if (Array.isArray(job.location)) location.push(...job.location);
        else if (job.location.name) location.push(job.location.name);
      }
      if (location.length === 0) location.push(COMPANY_LOCATION);

      let workmode = "hybrid";
      const type = (job.type || job.workMode || job.work_mode || job.workmode || "").toLowerCase();
      if (type.includes("remote")) workmode = "remote";
      else if (type.includes("on-site") || type.includes("office") || type.includes("onsite")) workmode = "on-site";

      const tags = (job.tags || job.skills || job.departments || []).map(s =>
        typeof s === "string" ? s.toLowerCase() : (s.name || "").toLowerCase()
      ).filter(Boolean);

      return { url, title, uid, workmode, location, tags };
    }),
    total
  };
}

function mapToJobModel(rawJob, cif, companyName = COMPANY_NAME) {
  const now = new Date().toISOString();

  const job = {
    url: rawJob.url,
    title: rawJob.title,
    company: companyName,
    cif: cif,
    location: rawJob.location?.length ? rawJob.location : undefined,
    tags: rawJob.tags?.length ? rawJob.tags : undefined,
    workmode: rawJob.workmode || undefined,
    date: now,
    status: "scraped"
  };

  Object.keys(job).forEach((k) => job[k] === undefined && delete job[k]);

  return job;
}

async function main() {
  const testOnlyOnePage = process.argv.includes("--test");

  try {
    fs.mkdirSync("tmp", { recursive: true });

    console.log("=== Step 1: Get existing jobs count ===");
    const existingResult = await querySOLR(COMPANY_CIF);
    const existingCount = existingResult.numFound;
    console.log(`Found ${existingCount} existing jobs in SOLR`);

    console.log("=== Step 2: Validate company via ANAF ===");
    const { company, cif, address } = await validateAndGetCompany();
    COMPANY_NAME = company;
    const localCif = cif;

    try {
      await upsertCompany({
        id: cif,
        company,
        brand: "Wolfpack Digital",
        status: "activ",
        location: address ? [address] : [COMPANY_LOCATION],
        website: ["https://www.wolfpack-digital.com"],
        career: ["https://www.wolfpack-digital.com/jobs"],
        lastScraped: new Date().toISOString().split('T')[0],
        scraperFile: "https://raw.githubusercontent.com/sebiboga/wolfpack-digital-srl-nodejs-scraper/master/.github/workflows/scrape.yml"
      });
    } catch (err) {
      console.log(`Note: Could not upsert company to SOLR core: ${err.message}`);
    }

    console.log("=== Step 3: Fetch jobs from Wolfpack Digital API ===");
    const apiData = await fetchJobsFromAPI();
    const parsed = parseApiJobs(apiData);
    const scrapedCount = parsed.jobs.length;
    console.log(`📊 Jobs fetched from Wolfpack Digital API: ${scrapedCount}`);

    if (scrapedCount === 0) {
      console.log("No jobs found - upserting empty array to clear previous jobs.");
    }

    const jobs = parsed.jobs.map(job => mapToJobModel(job, localCif));

    const payload = {
      source: "wolfpack-digital.com",
      scrapedAt: new Date().toISOString(),
      company: COMPANY_NAME,
      cif: localCif,
      jobs
    };

    fs.writeFileSync("tmp/jobs.json", JSON.stringify(payload, null, 2), "utf-8");
    console.log("Saved tmp/jobs.json");

    console.log("\n=== Step 4: Upsert jobs to SOLR ===");
    await upsertJobs(payload.jobs);

    const finalResult = await querySOLR(COMPANY_CIF);
    console.log(`\n📊 === SUMMARY ===`);
    console.log(`📊 Jobs existing in SOLR before scrape: ${existingCount}`);
    console.log(`📊 Jobs fetched from Wolfpack Digital: ${scrapedCount}`);
    console.log(`📊 Jobs in SOLR after scrape: ${finalResult.numFound}`);
    console.log(`====================`);

    console.log("\n=== DONE ===");
    console.log("Scraper completed successfully!");

  } catch (err) {
    console.error("Scraper failed:", err);
    process.exit(1);
  }
}

export { parseApiJobs, mapToJobModel };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
