import { maxCatalogBytes } from './catalogPack';

export function pickCatalogFile(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.hidden = true;
    document.body.append(input);
    input.addEventListener('cancel', () => { input.remove(); resolve(null); });
    input.addEventListener('change', () => {
      const file = input.files?.item(0);
      input.remove();
      if (!file) resolve(null);
      else if (file.size <= 0 || file.size > maxCatalogBytes) reject(new Error('Invalid catalog file size'));
      else file.text().then(resolve, reject);
    });
    input.click();
  });
}
