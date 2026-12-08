import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { navegadores, url } from './config.mjs';

test('da home à página comercial e ao contato escolhido', async (t) => {
  const browser = await chromium.launch(navegadores[0].opcoes);
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: {width:390, height:844} });
  // Captura a navegação criada pelo clique sem iniciar uma conversa externa.
  await page.route('https://wa.me/**', route => route.fulfill({
    status:200, contentType:'text/plain', body:'Destino de teste'
  }));
  await page.goto(url);
  await page.locator('#parcerias a[href="/parcerias/"]').click();
  assert.equal(new URL(page.url()).pathname,'/parcerias/');
  await page.getByRole('button',{name:'Abrir menu'}).click();
  await page.locator('#menu-principal').getByText('Projetos').click();
  assert.equal(new URL(page.url()).hash,'#projetos');
  await page.locator('.partner-hero .botao').click();
  const parceiro = new URL(page.url());
  assert.equal(parceiro.pathname,'/5511942130020');
  assert.match(parceiro.searchParams.get('text'),/parceria/);
  await page.goto(url);
  await page.locator('.hero a[href="#contato"]').click();
  await page.getByRole('link',{name:'Quero desenvolver um site'}).click();
  const empresa = new URL(page.url());
  assert.equal(empresa.pathname,parceiro.pathname);
  assert.match(empresa.searchParams.get('text'),/minha empresa/);
  assert.notEqual(empresa.href, parceiro.href);
});
