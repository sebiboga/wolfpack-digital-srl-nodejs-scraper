import { jest } from '@jest/globals';

describe('index.js Component Tests', () => {
  let index;

  beforeAll(async () => {
    index = await import('../../index.js');
  });

  describe('mapToJobModel', () => {
    it('should return a valid job object with required fields', () => {
      const raw = {
        url: 'https://www.wolfpack-digital.com/jobs/frontend-dev',
        title: 'Frontend Developer',
        uid: 'frontend-dev',
        workmode: 'remote',
        location: ['Cluj-Napoca'],
        tags: ['vue.js', 'nuxt']
      };

      const job = index.mapToJobModel(raw, '33986230', 'WOLFPACK DIGITAL S.R.L.');

      expect(job.url).toBe('https://www.wolfpack-digital.com/jobs/frontend-dev');
      expect(job.title).toBe('Frontend Developer');
      expect(job.company).toBe('WOLFPACK DIGITAL S.R.L.');
      expect(job.cif).toBe('33986230');
      expect(job.location).toEqual(['Cluj-Napoca']);
      expect(job.tags).toEqual(['vue.js', 'nuxt']);
      expect(job.workmode).toBe('remote');
      expect(job.status).toBe('scraped');
      expect(job.date).toBeDefined();
    });

    it('should omit undefined fields from output', () => {
      const raw = {
        url: 'https://www.wolfpack-digital.com/jobs/test',
        title: 'Test Job',
        uid: 'test'
      };

      const job = index.mapToJobModel(raw, '33986230', 'WOLFPACK DIGITAL S.R.L.');

      expect(job.url).toBeDefined();
      expect(job.title).toBeDefined();
      expect(job.company).toBeDefined();
      expect(job.cif).toBeDefined();
      expect(job.status).toBeDefined();
      expect(job.date).toBeDefined();
      expect(job.location).toBeUndefined();
      expect(job.tags).toBeUndefined();
      expect(job.workmode).toBeUndefined();
    });
  });

  describe('parseApiJobs', () => {
    it('should handle empty array from API', () => {
      const result = index.parseApiJobs([]);
      expect(result.jobs).toEqual([]);
      expect(result.total).toBe(0);
    });

    it('should handle API response with data wrapper', () => {
      const apiData = {
        data: [
          { id: 1, title: 'Dev', slug: 'dev' }
        ]
      };

      const result = index.parseApiJobs(apiData);
      expect(result.jobs.length).toBe(1);
      expect(result.jobs[0].title).toBe('Dev');
    });

    it('should parse job fields correctly', () => {
      const apiData = [
        {
          id: 1,
          title: 'Senior Vue Developer',
          slug: 'senior-vue-dev',
          location: 'Cluj-Napoca',
          type: 'Remote',
          skills: ['Vue.js', 'Nuxt.js']
        }
      ];

      const result = index.parseApiJobs(apiData);
      expect(result.jobs.length).toBe(1);
      expect(result.jobs[0].title).toBe('Senior Vue Developer');
      expect(result.jobs[0].url).toBe('https://www.wolfpack-digital.com/jobs/senior-vue-dev');
      expect(result.jobs[0].location).toContain('Cluj-Napoca');
      expect(result.jobs[0].workmode).toBe('remote');
      expect(result.jobs[0].tags).toContain('vue.js');
    });
  });
});
