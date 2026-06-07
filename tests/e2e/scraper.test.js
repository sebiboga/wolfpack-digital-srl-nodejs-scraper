import { jest } from '@jest/globals';

describe('E2E: End-to-End Scraper Test', () => {
  let index;

  beforeAll(async () => {
    index = await import('../../index.js');
  });

  describe('API Integration', () => {
    it('parseApiJobs should produce valid job models', () => {
      const apiData = [
        {
          id: 1,
          title: 'Senior React Developer',
          slug: 'senior-react-developer',
          location: 'Cluj-Napoca',
          type: 'Remote',
          skills: ['React', 'TypeScript']
        },
        {
          id: 2,
          title: 'DevOps Engineer',
          slug: 'devops-engineer',
          location: 'Cluj-Napoca',
          type: 'Hybrid',
          skills: ['AWS', 'Docker']
        }
      ];

      const parsed = index.parseApiJobs(apiData);
      expect(parsed.jobs.length).toBe(2);

      const models = parsed.jobs.map(j => index.mapToJobModel(j, '33986230', 'WOLFPACK DIGITAL S.R.L.'));

      models.forEach(job => {
        expect(job.url).toMatch(/^https:\/\/www\.wolfpack-digital\.com\/jobs\//);
        expect(job.company).toBe('WOLFPACK DIGITAL S.R.L.');
        expect(job.cif).toBe('33986230');
        expect(job.status).toBe('scraped');
        expect(job.date).toBeDefined();
      });
    });
  });
});
