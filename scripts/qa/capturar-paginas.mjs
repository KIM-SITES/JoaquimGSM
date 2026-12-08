import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import { url } from './config.mjs';

const pasta = 'docs/capturas';
await mkdir(pasta, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [pagina, rota] of [
    ['inicio', '/'],
    ['parcerias', '/parcerias/'],
  ]) {
    for (const [nome, width, height] of [
      ['desktop', 1440, 900],
      ['mobile', 390, 844],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: 'reduce',
      });
      await page.goto(new URL(rota, url).href);
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const imagem of document.images) {
          imagem.scrollIntoView();
          await imagem.decode();
        }
        scrollTo(0, 0);
      });
      await page.screenshot({
        path: pasta + '/' + pagina + '-' + nome + '.jpg',
        fullPage: true,
        quality: 86,
      });
      await page.screenshot({
        path: pasta + '/' + pagina + '-' + nome + '-abertura.jpg',
        quality: 89,
      });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
