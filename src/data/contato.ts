const base = 'https://wa.me/5511942130020?text=';
export const contato = {
  email: 'joaquimgsm.dev@gmail.com',
  site: base + encodeURIComponent('Olá, Joaquim! Quero conversar sobre o desenvolvimento de um site para minha empresa.'),
  parceria: base + encodeURIComponent('Olá, Joaquim! Quero conversar sobre uma parceria de desenvolvimento de sites para meus clientes.'),
  redes: [
    { nome: 'GitHub', url: 'https://github.com/JoaquimGSM' },
    { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/joaquimgsm/' },
  ],
} as const;
