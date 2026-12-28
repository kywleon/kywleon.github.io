/* Last step of `npm run build`: puts the finished HTML into docs/index.html,
   so visitors and search engines see the text before any JavaScript runs. */
import { readFileSync, writeFileSync } from 'node:fs';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

const page = 'docs/index.html';
const marker = '<!--app-->';
const template = readFileSync(page, 'utf8');
if (!template.includes(marker)) throw new Error(`${marker} is missing from ${page}`);
const html = renderToString(<StrictMode><App /></StrictMode>);
writeFileSync(page, template.replace(marker, () => html));
