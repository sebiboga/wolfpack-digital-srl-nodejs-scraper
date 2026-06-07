import { jest } from '@jest/globals';

describe('Public Repository Validation', () => {
  it('should have a LICENSE file', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('LICENSE');
    expect(exists).toBe(true);
  });

  it('should have a README.md file', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('README.md');
    expect(exists).toBe(true);
  });

  it('should have a CONTRIBUTING.md file', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('CONTRIBUTING.md');
    expect(exists).toBe(true);
  });

  it('should have a SECURITY.md file', async () => {
    const fs = await import('fs');
    const exists = fs.existsSync('SECURITY.md');
    expect(exists).toBe(true);
  });
});
