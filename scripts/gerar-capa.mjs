import { chromium } from 'playwright';
import sharp from 'sharp';
import { url, navegadores } from './qa/config.mjs';

const browser = await chromium.launch(navegadores[0].opcoes);
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 900 },
    reducedMotion: 'reduce',
  });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.locator('.retrato').evaluate((img) => img.decode());
  const imagem = await page.locator('.hero').screenshot();
  await sharp(imagem)
    .resize(1200, 630, { fit: 'contain', background: '#f6f4ef' })
    .jpeg({ quality: 87 })
    .toFile('public/compartilhamento.jpg');
} finally {
  await browser.close();
}
