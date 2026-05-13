import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'screenshots');
const BASE = 'http://localhost:4173';

const SHOTS = [
  { name: 'dashboard',   path: '/',           fullPage: false },
  { name: 'workflows',   path: '/workflows',  fullPage: false },
  { name: 'editor',      path: '/workflows/wf_001', fullPage: false },
  { name: 'execution',   path: '/execution',  fullPage: false },
  { name: 'evaluation',  path: '/evaluation', fullPage: false },
  { name: 'deployments', path: '/deployments',fullPage: false },
  { name: 'audit',       path: '/audit',      fullPage: false },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  colorScheme: 'dark',
});
const page = await ctx.newPage();

// Dark mode body class
await page.addInitScript(() => {
  document.documentElement.classList.add('dark');
});

for (const shot of SHOTS) {
  console.log(`📸 ${shot.name}...`);
  await page.goto(`${BASE}${shot.path}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({
    path: `${OUT}/${shot.name}.png`,
    fullPage: shot.fullPage,
    animations: 'disabled',
  });
}

await browser.close();
console.log('✅ All screenshots saved to screenshots/');
