import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { navegadores, url } from './config.mjs';

test('movimento é opcional e o conteúdo permanece disponível', async (t) => {
  const browser = await chromium.launch(navegadores[0].opcoes);
  t.after(() => browser.close());
  for (const opcoes of [
    { reducedMotion: 'reduce' },
    { reducedMotion: 'no-preference' },
    { javaScriptEnabled: false },
  ]) {
    const page = await browser.newPage({
      ...opcoes,
      viewport: { width: 390, height: 844 },
    });
    await page.goto(url);
    const foto = page.locator('[data-revelar="imagem"]');
    await foto.scrollIntoViewIfNeeded();
    const anima = opcoes.reducedMotion === 'no-preference';
    if (anima) await page.waitForSelector('[data-revelado]');
    assert.equal(
      await foto.evaluate((el) => getComputedStyle(el).animationName),
      anima ? 'aparecer-captura' : 'none',
    );
    assert.equal(await foto.isVisible(), true);
    const servico = page.locator('summary').nth(1);
    await servico.focus();
    await page.keyboard.press('Enter');
    assert.equal(await servico.locator('..').getAttribute('open'), '');
    await page.close();
  }
});

test('SEO, fonte e capa social em ambas as páginas', async (t) => {
  const browser = await chromium.launch(navegadores[0].opcoes);
  t.after(() => browser.close());
  const page = await browser.newPage();
  const titulos = new Set();
  for (const rota of ['/', '/parcerias/']) {
    await page.goto(new URL(rota, url).href);
    const origem =
      process.env.PORTFOLIO_SITE_URL || 'https://joaquim-gsm.vercel.app';
    assert.equal(
      await page.locator('link[rel=canonical]').getAttribute('href'),
      new URL(rota, origem).href,
    );
    assert.equal(
      await page.locator('meta[property="og:image"]').getAttribute('content'),
      new URL(rota === '/' ? '/compartilhamento.jpg' : '/parcerias-compartilhamento.jpg', origem).href,
    );
    const caminho = new URL(await page.locator('meta[property="og:image"]').getAttribute('content')).pathname;
    const image = await page.request.get(new URL(caminho, url).href);
    assert.equal(image.status(), 200);
    const meta = await sharp(await image.body()).metadata();
    assert.deepEqual([meta.width, meta.height, meta.format], [1200, 630, 'jpeg']);
    assert.equal(await page.locator('h1').count(), 1);
    titulos.add(await page.title());
    assert.ok(
      await page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.check('16px Manrope');
      }),
    );
  }
  assert.equal(titulos.size, 2);
});
