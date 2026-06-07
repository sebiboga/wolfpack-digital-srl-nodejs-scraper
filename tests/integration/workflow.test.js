import { jest } from '@jest/globals';

describe('Integration: Scraper Workflow', () => {
  let index;

  beforeAll(async () => {
    index = await import('../../index.js');
  });

  describe('parseApiJobs', () => {
    it('should handle API response with jobs wrapper', () => {
      const apiData = {
        jobs: [
          { id: 1, name: 'Developer', slug: 'developer' }
        ]
      };

      const result = index.parseApiJobs(apiData);
      expect(result.jobs.length).toBe(1);
      expect(result.jobs[0].title).toBe('Developer');
    });

    it('should handle direct array', () => {
      const result = index.parseApiJobs([
        { id: 1, title: 'Frontend', slug: 'frontend', location: 'Cluj-Napoca' }
      ]);

      expect(result.jobs.length).toBe(1);
      expect(result.jobs[0].location).toContain('Cluj-Napoca');
    });
  });

  describe('mapToJobModel', () => {
    it('should produce SOLR-compatible output', () => {
      const raw = {
        url: 'https://www.wolfpack-digital.com/jobs/test',
        title: 'Test',
        uid: 'test',
        workmode: 'hybrid',
        location: ['Cluj-Napoca']
      };

      const job = index.mapToJobModel(raw, '33986230', 'WOLFPACK DIGITAL S.R.L.');

      expect(job).toMatchObject({
        url: expect.any(String),
        title: expect.any(String),
        company: expect.any(String),
        cif: expect.any(String),
        date: expect.any(String),
        status: 'scraped'
      });
    });
  });
});
