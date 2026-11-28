import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pages = [
  'index.html',
  'associations-plantes.html',
  'plantes-nurses.html',
  'arbres-secheresse.html',
  'calendrier-recoltes.html',
  'calendrier-semis.html',
  'guide-paillage.html',
  'jardin-de-demain-prototype.html',
  'jardins-vivants.html',
  'pharmacopee.html',
  'semis-arbres.html',
  'temps-au-jardin.html'
];

const widths = [390, 834, 1440];
const capturesDir = join(__dirname, 'captures-audit');

mkdirSync(capturesDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

for (const htmlPage of pages) {
  const pageName = htmlPage.replace('.html', '');

  for (const width of widths) {
    await page.setViewportSize({ width, height: 1024 });
    await page.goto(`file://${join(__dirname, htmlPage)}`);
    await page.waitForTimeout(500);

    const screenshotPath = join(capturesDir, `${pageName}-${width}.png`);
    await page.screenshot({
      path: screenshotPath,
      fullPage: true
    });

    console.log(`✓ ${pageName} @ ${width}px`);
  }
}

await browser.close();
console.log(`\n✓ ${pages.length * widths.length} captures dans ${capturesDir}`);
