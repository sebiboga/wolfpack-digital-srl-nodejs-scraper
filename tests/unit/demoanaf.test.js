import { jest } from '@jest/globals';

describe('src/anaf.js Tests', () => {
  let anaf;

  beforeAll(async () => {
    anaf = await import('../../src/anaf.js');
  });

  describe('searchCompany', () => {
    it('should be a function', () => {
      expect(typeof anaf.searchCompany).toBe('function');
    });
  });

  describe('getCompanyFromANAF', () => {
    it('should be a function', () => {
      expect(typeof anaf.getCompanyFromANAF).toBe('function');
    });
  });
});
