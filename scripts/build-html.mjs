// Склеивает layout.html и partials/ в готовый index.html для браузера.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Маркер в layout.html и файл с разметкой секции
const slots = [
  { marker: '<div data-include="sprite" hidden></div>', file: 'partials/sprite.html' },
  { marker: '<div data-include="header"></div>', file: 'partials/header.html' },
  { marker: '<div data-include="hero"></div>', file: 'partials/hero.html' },
  { marker: '<div data-include="perks"></div>', file: 'partials/perks.html' },
  { marker: '<div data-include="trims"></div>', file: 'partials/trims.html' },
  { marker: '<div data-include="stock"></div>', file: 'partials/stock.html' },
  { marker: '<div data-include="lead"></div>', file: 'partials/lead.html' },
  { marker: '<div data-include="banks"></div>', file: 'partials/banks.html' },
  { marker: '<div data-include="seo"></div>', file: 'partials/seo.html' },
  { marker: '<div data-include="footer"></div>', file: 'partials/footer.html' },
];

let html = readFileSync(join(root, 'layout.html'), 'utf8');

for (const { marker, file } of slots) {
  if (!html.includes(marker)) {
    throw new Error(`В layout.html нет маркера: ${marker}`);
  }
  const chunk = readFileSync(join(root, file), 'utf8').trim();
  html = html.replace(marker, chunk);
}

writeFileSync(join(root, 'index.html'), html);
console.log('index.html обновлён');