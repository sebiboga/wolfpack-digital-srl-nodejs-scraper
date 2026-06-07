import { jest } from '@jest/globals';

describe('solr.js Tests', () => {
  let solr;

  beforeAll(async () => {
    solr = await import('../../solr.js');
  });

  describe('getSolrAuth', () => {
    it('should return undefined when SOLR_AUTH is not set', () => {
      expect(solr.getSolrAuth()).toBeUndefined();
    });
  });
});
