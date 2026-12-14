import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets/images/hero');

const files = ['car-hero-white.svg', 'car-hero-gray.svg', 'car-hero-green.svg'];

for (const name of files) {
  const path = join(root, name);
  const content = readFileSync(path, 'utf8');
  const match = content.match(/xlink:href="(data:image\/[^"]+)"/);
  if (!match) {
    throw new Error(`Не найден data URI в ${name}`);
  }

  const fixed = `<svg width="568" height="300" viewBox="0 0 1280 675" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" preserveAspectRatio="xMidYMid meet">
<image width="1280" height="675" preserveAspectRatio="xMidYMid meet" xlink:href="${match[1]}"/>
</svg>
`;

  writeFileSync(path, fixed);
  console.log(`OK ${name}`);
}