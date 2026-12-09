import { chromium } from 'playwright';
import sharp from 'sharp';
import { url, navegadores } from './qa/config.mjs';

const browser = await chromium.launch(navegadores[0].opcoes);
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 900 },
    reducedMotion: 'reduce',
  });
  const parceria = process.argv.includes('--parcerias');
  await page.goto(new URL(parceria ? '/parcerias/' : '/', url).href);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const abertura = page.locator(parceria ? '.partner-hero' : '.hero');
  await abertura.locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
  if (parceria) {
    await page.addStyleTag({ content: `
      .capa-parcerias { min-height: 630px; }
      .capa-parcerias .acoes, .mostruario figcaption { display: none; }
      .resumo-parcerias { font-size: 22px; }
      .capa-parcerias .signature { font-size: 36px; }
    ` });
    await page.locator('.capa-parcerias .hero-conteudo').evaluate(el => {
      const assinatura = document.createElement('p');
      assinatura.className = 'signature';
      assinatura.textContent = 'Joaquim Moura';
      el.append(assinatura);
    });
  }
  const imagem = await abertura.screenshot();
  await sharp(imagem)
    .resize(1200, 630, { fit: 'contain', background: '#f6f4ef' })
    .jpeg({ quality: 87 })
    .toFile(parceria ? 'public/parcerias-compartilhamento.jpg' : 'public/compartilhamento.jpg');
} finally {
  await browser.close();
}
