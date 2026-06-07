import { jest } from '@jest/globals';

describe('GitHub Topics Validation', () => {
  it('PUBLIC.md should exist', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('PUBLIC.md');
    expect(exists).toBe(true);
  });

  it('TOPICS.md should exist', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('TOPICS.md');
    expect(exists).toBe(true);
  });
});
