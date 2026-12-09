# Joaquim Moura · Design e desenvolvimento de sites

Portfólio de um desenvolvedor independente, feito com Astro, TypeScript e CSS. A página inicial apresenta os trabalhos e atende empresas e parceiros. A rota `/parcerias/` serve como apresentação direta para agências e profissionais de marketing e design.

## Executar e revisar

Use Node.js 24 e o arquivo de lock do projeto.

```sh
npm ci
npm run dev
```

Abra a [página inicial local](http://localhost:4321/) ou a [página de parcerias](http://localhost:4321/parcerias/). Para revisar o pacote de produção, encerre o servidor de desenvolvimento e execute os comandos abaixo.

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

## Conteúdo e manutenção

| Alteração | Local |
| --- | --- |
| Curadoria, descrições, URLs e textos alternativos | [Dados dos projetos](src/data/projetos.ts) |
| WhatsApp, mensagens distintas, e-mail e redes | [Contato](src/data/contato.ts) |
| Página comercial para parceiros | [Página de parcerias](src/pages/parcerias.astro) |
| Serviços, etapas e apresentação pessoal | [Componentes](src/components/) |
| Paleta, tipografia, layout e estados de interação | [Estilos](src/styles/) |
| Metadados e navegação compartilhados | [Layout principal](src/layouts/BaseLayout.astro) |

Os retratos e as capturas responsivas ficam em `src/assets/`. Para atualizar os demonstrativos, execute `npm run capturar`, confira os seis PNGs e o relatório em `capturas-candidatas/` e rode `npm run otimizar:capturas`. A configuração de cada composição está em [ProjectImage.astro](src/components/ProjectImage.astro) e no CSS. A Manrope é hospedada localmente com [licença OFL](public/fonts/OFL-Manrope.txt).

## Verificação

Com a prévia ativa, execute em um segundo terminal. O teste de zoom usa o Chromium do Playwright. A suíte também usa Google Chrome instalado, Firefox e WebKit. Para selecionar Chromium para os testes que usam Chrome, defina `CHROME_CHANNEL=chromium`.

```sh
npx playwright install chromium firefox webkit
npm test
npm run qa:destinos
npm run qa:desempenho
node scripts/qa/capturar-paginas.mjs
```

Os resultados brutos ficam em `evidencias/`. Os arquivos de revisão visual versionados ficam em [docs/capturas](docs/capturas/). `PORTFOLIO_URL` seleciona a prévia e `EVIDENCIAS_DIR` seleciona o diretório de relatórios. A checagem dos destinos requer acesso à internet. Um bloqueio de consulta externa aparece no relatório com o status recebido.

Para atualizar a capa social, abra a prévia já construída, execute `node scripts/gerar-capa.mjs` para a inicial ou `node scripts/gerar-capa.mjs --parcerias` para a página comercial e faça um novo build.

A [validação da página de parcerias](docs/parcerias.md) registra a revisão visual, os testes de navegação e o desempenho da rota comercial.

## Deploy

1. Na hospedagem, use a raiz deste repositório, Node.js 24 e instalação com `npm ci`.
2. Na Vercel, selecione o preset Astro. O comando de build é `npm run build` e o diretório de saída é `dist`.
3. O domínio canônico padrão é `https://joaquim-gsm.vercel.app`. Para outro domínio, defina `PORTFOLIO_SITE_URL` com a origem HTTPS antes do build.
4. Confira a prévia em `/` e `/parcerias/`, inclusive em acesso direto. Em outra hospedagem estática, habilite a resolução de `index.html` nos diretórios.
5. Publique em produção após autorização de Joaquim. Se a principal estiver ligada ao deploy automático da Vercel, faça a revisão em uma branch de prévia antes de enviar alterações à principal.

[Direção de arte e skills](DESIGN.md) · [Relatório de validação e capturas](docs/validacao-redesign.md) · [Origem das imagens dos projetos](docs/capturas.md)
