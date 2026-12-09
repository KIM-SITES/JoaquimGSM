# Página comercial de parcerias

A rota `/parcerias` apresenta a proposta de desenvolvimento sob demanda de Joaquim Moura para agências e profissionais de marketing e design. A navegação principal já continha o acesso à página. O cabeçalho comercial oferece retorno ao portfólio e contato direto por WhatsApp.

## Conteúdo e direção visual

O recorte curvo da abertura retoma a moldura do retrato da home. Na superfície lilás, a prancha reúne as interfaces móveis de FASE / FORMA, Lâmina Piscinas e Entrear Climatização. A galeria sobre grafite mostra os três demonstrativos em desktop e celular, identifica o segmento de cada um e permite visitar cada site. As imagens vêm das [capturas reais dos projetos](capturas.md).

A proposta explica quem conduz o relacionamento com o cliente, como solicitar desenvolvimento por projeto e em que condições combinar white-label. Os cinco serviços, as quatro etapas e a apresentação pessoal precedem o contato. Os botões comerciais abrem a mesma mensagem no WhatsApp. O e-mail oferece um segundo canal.

O HTML estático inclui título, descrição, URL canônica, Open Graph e Twitter Card. A [capa de compartilhamento](../public/parcerias-compartilhamento.jpg) tem 1200 × 630 px. O gerador usa as telas reais e a fonte local da página. O [README](../README.md) descreve como regenerar a imagem e configurar o domínio de publicação.

## Revisão no navegador

| Formato | Abertura | Página inteira |
| --- | --- | --- |
| Desktop, 1440 × 900 | [Ver abertura](capturas/parcerias-desktop-abertura.jpg) | [Ver página](capturas/parcerias-desktop.jpg) |
| Celular, 390 × 844 | [Ver abertura](capturas/parcerias-mobile-abertura.jpg) | [Ver página](capturas/parcerias-mobile.jpg) |

A revisão corrigiu o enquadramento da primeira interface, a altura do retrato na apresentação pessoal e a quebra do título no celular. Na home, comparamos o título, o conteúdo principal, a navegação e o rodapé com o HTML do build anterior. Os quatro coincidiram. As aberturas de desktop e celular e a captura integral de desktop também coincidiram byte a byte. Na captura integral de celular houve variação de rasterização dentro de duas imagens da galeria. A inspeção lado a lado confirmou o mesmo conteúdo e enquadramento.

## Acessibilidade e desempenho

A suíte do repositório passou em 82 testes. A matriz incluiu as duas rotas em 12 dimensões de viewport no Chrome, Firefox e WebKit, de 320 a 1920 px de largura. Verificou carregamento das imagens, erros de console e conteúdo fora da tela. O percurso comercial cobriu acesso direto por `/parcerias`, entrada pela navegação da home, retorno ao portfólio e clique no WhatsApp.

O axe verificou as duas rotas em 320, 390 e 1440 px, incluindo o menu móvel aberto, com as regras WCAG 2.0, 2.1 e 2.2 de nível A/AA disponíveis na suíte. A verificação passou sem violações detectadas. Os testes verificaram foco, teclado, alvos de pelo menos 44 × 44 px, navegação sem JavaScript e zoom do navegador. Na página comercial, o teste com movimento reduzido confirmou o acesso aos três demonstrativos, aos contatos e ao retorno à home.

Três execuções do Lighthouse 13.6.0 no perfil móvel mediram o build local de `/parcerias/`.

| Execução | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 98 | 100 | 100 | 100 | 2,03 s | 129 ms |
| 2 | 93 | 100 | 100 | 100 | 2,03 s | 290 ms |
| 3 | 98 | 100 | 100 | 100 | 2,03 s | 138 ms |

A transferência medida foi de 236.225 bytes por execução. O maior CLS registrado foi 0,00011. Para repetir a medição, configure `PORTFOLIO_URL` com a URL local completa da página comercial e execute `npm run qa:desempenho`.

## Destinos e compartilhamento

Os três demonstrativos e o GitHub responderam HTTP 200. O WhatsApp redirecionou para a página de envio com o número `5511942130020` e o texto “Olá, Joaquim! Conheci seu trabalho e gostaria de conversar sobre uma possível parceria de desenvolvimento.” O link de e-mail usa `joaquimgsm.dev@gmail.com`. As rotas e âncoras internas foram verificadas no HTML servido.

O LinkedIn respondeu HTTP 999 à consulta HTTP e ao acesso pelo Chrome. A verificação estrita `npm run qa:destinos` sinaliza esse único endereço. A prévia social foi verificada no build local, com leitura dos metadados e da imagem servida. A apresentação final nos aplicativos depende do rastreamento do endereço publicado.
