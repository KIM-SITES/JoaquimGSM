import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { navegadores, url } from './config.mjs';

const mensagem = 'Olá, Joaquim! Conheci seu trabalho e gostaria de conversar sobre uma possível parceria de desenvolvimento.';

test('da home à página comercial e ao contato escolhido', async (t) => {
  const browser = await chromium.launch(navegadores[0].opcoes);
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: {width:390, height:844} });
  // Captura a navegação criada pelo clique sem iniciar uma conversa externa.
  await page.route('https://wa.me/**', route => route.fulfill({
    status:200, contentType:'text/plain', body:'Destino de teste'
  }));
  const direta = await page.goto(new URL('/parcerias', url).href);
  assert.equal(direta.status(), 200);
  await page.getByRole('button',{name:'Abrir menu'}).click();
  await page.getByRole('link',{name:'Voltar ao portfólio'}).click();
  assert.equal(new URL(page.url()).pathname,'/');
  await page.getByRole('button',{name:'Abrir menu'}).click();
  await page.getByRole('navigation').getByRole('link',{name:'Parcerias'}).click();
  assert.equal(new URL(page.url()).pathname,'/parcerias/');
  await page.getByRole('button',{name:'Abrir menu'}).click();
  await page.locator('#menu-principal').getByText('Projetos').click();
  assert.equal(new URL(page.url()).hash,'#projetos');
  await page.locator('.partner-hero .botao').click();
  const parceiro = new URL(page.url());
  assert.equal(parceiro.pathname,'/5511942130020');
  assert.equal(parceiro.searchParams.get('text'), mensagem);
  await page.goto(url);
  await page.locator('.hero a[href="#contato"]').click();
  await page.getByRole('link',{name:'Quero desenvolver um site'}).click();
  const empresa = new URL(page.url());
  assert.equal(empresa.pathname,parceiro.pathname);
  assert.match(empresa.searchParams.get('text'),/minha empresa/);
  assert.notEqual(empresa.href, parceiro.href);
});

test('proposta e demonstrativos continuam acessíveis sem JavaScript e com movimento reduzido', async (t) => {
  const browser = await chromium.launch(navegadores[0].opcoes);
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, javaScriptEnabled: false, reducedMotion: 'reduce',
  });
  await page.goto(new URL('/parcerias/', url).href);
  assert.equal(await page.locator('.hero-conteudo').evaluate(el => getComputedStyle(el).animationName), 'none');
  for (const link of await page.locator('a[href^="https://wa.me/"]').all()) {
    const destino = new URL(await link.getAttribute('href'));
    assert.equal(destino.pathname, '/5511942130020');
    assert.equal(destino.searchParams.get('text'), mensagem);
  }
  await page.getByRole('link', { name: 'Conheça meu trabalho' }).click();
  assert.equal(new URL(page.url()).hash, '#projetos');
  assert.deepEqual(await page.locator('#projetos a').evaluateAll(links => links.map(link => link.href)), [
    'https://fase-forma.vercel.app/', 'https://lamina-chi.vercel.app/', 'https://entrear.vercel.app/',
  ]);
  await page.getByRole('navigation').getByRole('link', { name: 'Voltar ao portfólio' }).click();
  assert.equal(new URL(page.url()).pathname, '/');
});
