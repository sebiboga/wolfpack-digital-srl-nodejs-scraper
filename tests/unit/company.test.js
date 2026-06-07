import { jest } from '@jest/globals';

describe('company.js Tests', () => {
  let company;

  beforeAll(async () => {
    company = await import('../../company.js');
  });

  describe('getCompanyBrand', () => {
    it('should return the company brand', () => {
      expect(company.getCompanyBrand()).toBe('Wolfpack Digital');
    });
  });
});
