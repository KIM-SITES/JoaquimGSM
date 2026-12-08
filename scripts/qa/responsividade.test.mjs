import assert from 'node:assert/strict';
import { test } from 'node:test';
import { larguras, navegadores, salvarRelatorio, url } from './config.mjs';

test('layout, conteúdo, recursos e console das duas rotas', async (t) => {
  const resultados = [];
  for (const { nome, motor, opcoes } of navegadores) {
    const browser = await motor.launch(opcoes);
    try {
      for (const rota of ['/', '/parcerias/']) {
        for (const [width, height] of larguras) {
          await t.test(
            nome + ' ' + rota + ' ' + width + '×' + height,
            async () => {
              const page = await browser.newPage({
                viewport: { width, height },
                reducedMotion: 'reduce',
              });
              const erros = [];
              page.on('pageerror', (e) => erros.push(e.message));
              page.on('console', (m) => {
                if (['error', 'warning'].includes(m.type()))
                  erros.push(m.text());
              });
              page.on('response', (r) => {
                if (r.status() >= 400) erros.push(r.status() + ' ' + r.url());
              });
              try {
                const response = await page.goto(new URL(rota, url).href);
                assert.equal(response.status(), 200);
                await page.evaluate(() =>
                  document.fonts.ready.then(() => true),
                );
                for (const image of await page.locator('img').all()) {
                  await image.scrollIntoViewIfNeeded();
                  await page.waitForFunction(
                    (img) => img.complete && img.naturalWidth > 0,
                    await image.elementHandle(),
                    { timeout: 8000 },
                  );
                  await image.evaluate((img) => img.decode());
                }
                assert.ok(
                  await page.evaluate(
                    () => document.documentElement.scrollWidth <= innerWidth,
                  ),
                );
                const excesso = await page
                  .locator('h1,h2,h3,p,a:visible:not(.skip-link),summary')
                  .evaluateAll((elements) =>
                    elements
                      .filter((el) => {
                        const range = document.createRange();
                        range.selectNodeContents(el);
                        return [...range.getClientRects()].some(
                          (r) =>
                            r.width &&
                            (r.right > innerWidth + 1 || r.left < -1),
                        );
                      })
                      .map((el) => el.textContent),
                  );
                assert.deepEqual(excesso, []);
                assert.equal(
                  await page.locator('.menu-toggle').isVisible(),
                  width <= 800,
                );
                if (rota === '/') {
                  const retrato = page.locator('.retrato');
                  assert.equal(
                    await retrato.getAttribute('fetchpriority'),
                    'high',
                  );
                  assert.equal(
                    await retrato.evaluate((el) => getComputedStyle(el).filter),
                    'none',
                  );
                }
                assert.equal(await page.locator('.desktop-shot').count(), 3);
                assert.equal(await page.locator('.mobile-shot').count(), 3);
                assert.deepEqual(erros, []);
                resultados.push({
                  nome,
                  versao: browser.version(),
                  rota,
                  width,
                  height,
                });
              } finally {
                await page.close();
              }
            },
          );
        }
      }
    } finally {
      await browser.close();
      await salvarRelatorio('responsividade.json', resultados);
    }
  }
});
