import { getAssetPath } from './getAssetPath';

describe('getAssetPath', () => {
  it('should return the correct path for a file', () => {
    const expectedPath = 'assets/svg/logo.svg';
    const actualPath = getAssetPath('logo', 'svg');
    expect(actualPath).toBe(expectedPath);
  });
});
