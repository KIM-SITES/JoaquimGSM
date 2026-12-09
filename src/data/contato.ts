const base = 'https://wa.me/5511942130020?text=';
export const contato = {
  email: 'joaquimgsm.dev@gmail.com',
  site: base + encodeURIComponent('Olá, Joaquim! Quero conversar sobre o desenvolvimento de um site para minha empresa.'),
  parceria: base + encodeURIComponent('Olá, Joaquim! Quero conversar sobre uma parceria de desenvolvimento de sites para meus clientes.'),
  proposta: base + encodeURIComponent('Olá, Joaquim! Conheci seu trabalho e gostaria de conversar sobre uma possível parceria de desenvolvimento.'),
  redes: [
    { nome: 'GitHub', url: 'https://github.com/JoaquimGSM' },
    { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/joaquimgsm/' },
  ],
} as const;
