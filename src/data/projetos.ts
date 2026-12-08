interface Projeto {
  id: string;
  nome: string;
  segmento: string;
  descricao: string;
  url: `https://${string}`;
  alt: string;
  demonstrativo: true;
}

export const projetos = [
  {
    id: 'fase-forma',
    nome: 'FASE / FORMA',
    segmento: 'Iluminação e automação',
    descricao: 'Luz indireta e interiores em meia-luz dão o tom a uma apresentação de iluminação e automação residencial.',
    url: 'https://fase-forma.vercel.app',
    alt: 'Página inicial de FASE / FORMA com iluminação indireta quente em uma sala e o título “O invisível sustenta”.',
    demonstrativo: true,
  },
  {
    id: 'lamina',
    nome: 'Lâmina Piscinas',
    segmento: 'Arquitetura de piscinas',
    descricao: 'A paisagem conduz a navegação. Fotografias amplas e títulos delicados aproximam o projeto de piscinas de um editorial de arquitetura.',
    url: 'https://lamina-chi.vercel.app',
    alt: 'Página inicial de Lâmina com uma piscina diante de um jardim e o título “Piscinas, entre luz e paisagem”.',
    demonstrativo: true,
  },
  {
    id: 'entrear',
    nome: 'Entrear Climatização',
    segmento: 'Climatização',
    descricao: 'Ambientes reais e uma apresentação direta dos serviços orientam a escolha até o pedido de orçamento.',
    url: 'https://entrear.vercel.app',
    alt: 'Página inicial de Entrear com o título “Conforto tem medida” e fotos de ambientes climatizados.',
    demonstrativo: true,
  },
] as const satisfies readonly Projeto[];

export type ProjetoId = (typeof projetos)[number]['id'];
