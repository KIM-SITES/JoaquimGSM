import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { salvarRelatorio, url, navegadores } from './config.mjs';

const browser = await chromium.launch(navegadores[0].opcoes);
const resultados = [];
try {
  const page = await browser.newPage();
  const externos = new Set();
  for (const rota of ['/', '/parcerias/']) {
    await page.goto(new URL(rota, url).href);
    const links = await page
      .locator('a')
      .evaluateAll((items) => items.map((a) => a.href));
    const mensagens = new Set();
    for (const href of links) {
      const link = new URL(href);
      if (link.origin === new URL(url).origin) {
        const res = await page.request.get(link.href);
        assert.equal(res.status(), 200);
        if (link.hash)
          assert.ok(
            (await res.text()).includes('id="' + link.hash.slice(1) + '"'),
          );
      } else if (link.protocol === 'mailto:') {
        assert.equal(link.pathname, 'joaquimgsm.dev@gmail.com');
      } else {
        if (link.host === 'wa.me') {
          assert.equal(link.pathname, '/5511942130020');
          mensagens.add(link.searchParams.get('text'));
        }
        externos.add(href);
      }
    }
    assert.ok([...mensagens].some((m) => m.includes('parceria')));
    if (rota === '/')
      assert.ok([...mensagens].some((m) => m.includes('minha empresa')));
    for (const link of await page.locator('a[target="_blank"]').all())
      assert.match(await link.getAttribute('rel'), /noopener/);
  }
  for (const href of externos) {
    const r = await fetch(href, { signal: AbortSignal.timeout(20000) });
    resultados.push({ href, status: r.status, final: r.url });
    await r.body?.cancel();
  }
  console.table(resultados);
  assert.ok(
    resultados.every((r) => r.status >= 200 && r.status < 400),
    'Há destinos que pedem revisão no relatório.',
  );
} finally {
  await salvarRelatorio('destinos.json', resultados);
  await browser.close();
}
