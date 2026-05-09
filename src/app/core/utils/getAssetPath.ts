export const getAssetPath = (fileName: string, extension: string): string =>
  `assets/${extension}/${fileName}.${extension}`;
