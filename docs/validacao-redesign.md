# Validação do redesign · 8 de dezembro de 2026

A revisão do redesign usou o build estático servido em `127.0.0.1:4321`. As duas entradas testadas foram `/` e `/parcerias/`. A rota comercial passou por uma revisão posterior, descrita na [validação de parcerias](parcerias.md). Os links abaixo abrem as capturas atuais.

| Página | Desktop, 1440 × 900 | Celular, 390 × 844 |
| --- | --- | --- |
| Inicial | [Abertura](capturas/inicio-desktop-abertura.jpg) · [Página inteira](capturas/inicio-desktop.jpg) | [Abertura](capturas/inicio-mobile-abertura.jpg) · [Página inteira](capturas/inicio-mobile.jpg) |
| Parcerias | [Abertura](capturas/parcerias-desktop-abertura.jpg) · [Página inteira](capturas/parcerias-desktop.jpg) | [Abertura](capturas/parcerias-mobile-abertura.jpg) · [Página inteira](capturas/parcerias-mobile.jpg) |

## Revisão visual

Na primeira composição desktop, o título e a descrição de FASE / FORMA ocupavam linhas diferentes da grade e o texto ficava distante do projeto. A versão final reúne título, segmento, descrição e acesso ao site ao lado da captura. No celular a mesma ficha acompanha a imagem na ordem de leitura. Também foram removidos rótulos redundantes dos serviços e do processo.

O rosto permanece livre de texto, com a roupa e a janela reconhecíveis nas duas aberturas. A moldura acompanha o contorno externo e a assinatura ocupa a margem inferior. A página para parceiros apresenta uma interface de orçamento já na primeira tela. As capturas completas foram inspecionadas novamente após os ajustes.

## Testes funcionais e acessibilidade

A execução final de `npm test` passou em 81 de 81 testes, sem falhas ou testes pulados.

| Verificação | Resultado |
| --- | --- |
| Astro | `npm run check` com zero erros, avisos ou sugestões. `npm run build` gerou as duas páginas estáticas. |
| Navegadores | Chrome 158.0.8127.108, Firefox 159.0 e WebKit 27.2 no Windows. |
| Matriz de layout | 72 combinações das duas rotas, três navegadores e 12 viewports. Larguras em px de 320, 360, 375, 390, 430, 768, 844 em paisagem, 900, 1024, 1280, 1440 e 1920. Nenhum overflow horizontal, falha de imagem, erro JavaScript, aviso de console ou erro HTTP de recurso local registrado nessa matriz. |
| Teclado e menu | Link de salto, foco visível, navegação por Tab, ativação por Enter ou espaço, fechamento por Escape, troca de largura e retorno ao topo verificados. A navegação segue disponível sem JavaScript. |
| Controles e movimento | Abertura de serviços pelo teclado, conteúdo visível com JavaScript desligado e comportamento de movimento reduzido verificados. |
| Zoom | Zoom real de 200% no Chromium, viewport efetivo de 712 px, largura do documento de 712 px e menu funcional. |
| axe | Zero violações detectadas nas regras WCAG A e AA configuradas, em 320, 390 e 1440 px nas duas páginas. A execução verifica regras automatizáveis. |
| Percursos comerciais | Clique da inicial para a rota de parceria, navegação até os trabalhos e acionamento dos dois contatos. O teste de clique intercepta a navegação externa. A consulta HTTP separada verifica o redirecionamento real, sem enviar mensagens. |
| Metadados | Um H1 por página, títulos distintos, canonical por rota e capa social JPEG de 1200 × 630. |

A revisão corrigiu os nomes de links que ocultavam o rótulo visível, o alvo de toque de “Sobre” e o foco inicial no WebKit. O ensaio de imagens passou a aguardar a carga nativa antes de pedir decodificação no Firefox. O teste de zoom aguarda a adaptação do menu após a mudança de viewport.

## Desempenho

Lighthouse 13.6.0, perfil mobile simulado, três execuções locais por rota. As pontuações são de laboratório. LCP mede a exibição do maior elemento visível. CLS mede deslocamentos de layout.

| Página | Desempenho, na ordem das execuções | LCP mediano | Maior CLS observado | Acessibilidade / boas práticas / SEO |
| --- | --- | ---: | ---: | --- |
| Inicial | 96, 97, 99 | 1,585 s | 0,00110 | 100 / 100 / 100 nas três |
| Parcerias | 98, 97, 94 | 1,658 s | 0,00177 | 100 / 100 / 100 nas três |

O retrato recebe prioridade alta na inicial. As capturas abaixo da dobra usam carregamento nativo tardio. A página comercial prioriza seu próprio exemplo. A fonte e as imagens são locais. As capturas mobile otimizadas vão de 31.622 a 44.614 bytes.

## Destinos e limites da verificação

Os três demonstrativos e o GitHub responderam HTTP 200. Os links para empresas e para parceiros levaram à página de envio do WhatsApp com o número 5511942130020 e a mensagem correspondente, ambos com HTTP 200. Os endereços internos e as âncoras foram conferidos no HTML servido. O contato por e-mail usa `joaquimgsm.dev@gmail.com` nas duas páginas.

O endereço do LinkedIn coincide com o registrado no projeto anterior. Tanto a consulta HTTP quanto a navegação pelo rodapé no Chrome receberam HTTP 999 do LinkedIn. O conteúdo do perfil público ficou sem confirmação nesta execução. A checagem estrita `qa:destinos` sinaliza esse destino.

O verificador próprio da TasteSkill terminou com `GATE: ERROR (consistency.mjs could not walk 1440, 390; check.mjs could not run (exit 2: check: timed out))`. Ele não concluiu as verificações internas de composição nessas duas larguras. A matriz Playwright separada e a inspeção das capturas cobriram ambas. A avaliação estética da ferramenta permanece inconclusiva.

## Reprodução

O [README](../README.md) contém os comandos de build, prévia, QA e deploy. Os scripts produzem os JSONs locais de responsividade, acessibilidade, destinos, zoom e Lighthouse em `evidencias/`. A documentação de [direção de arte](../DESIGN.md) registra referências, skills e critérios de curadoria.
