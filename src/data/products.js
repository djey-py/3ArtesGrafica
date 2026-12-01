import { MSG } from '../utils/whatsapp.js';

/**
 * Produtos oficiais da Gráfica SubliRápida.
 * As imagens são mockups ilustrativos, não fotografias de trabalhos reais.
 */
export const products = [
  {
    id: 'almofadas',
    name: 'Almofadas Personalizadas',
    short: 'Almofadas',
    description:
      'Almofadas personalizadas com fotografias, nomes, frases especiais e designs exclusivos.',
    image: '/images/produto-almofada.png',
    message: MSG.almofadas,
    tag: 'Momentos especiais',
  },
  {
    id: 'canecas',
    name: 'Canecas Personalizadas',
    short: 'Canecas',
    description:
      'Canecas personalizadas para oferecer, utilizar no dia a dia ou divulgar uma marca.',
    image: '/images/produto-caneca.png',
    message: MSG.canecas,
    tag: 'Dia a dia & Marcas',
  },
  {
    id: 'relogios',
    name: 'Relógios Personalizados',
    short: 'Relógios',
    description:
      'Relógios personalizados com fotografias, nomes ou composições gráficas especiais.',
    image: '/images/produto-relogio.png',
    message: MSG.relogios,
    tag: 'Decoração',
  },
  {
    id: 'carteiras',
    name: 'Carteiras Personalizadas',
    short: 'Carteiras',
    description:
      'Carteiras personalizadas, ideais para presentes exclusivos e lembranças especiais.',
    image: '/images/produto-carteira.png',
    message: MSG.carteiras,
    tag: 'Presentes exclusivos',
  },
  {
    id: 'portachaves',
    name: 'Porta-Chaves Personalizados',
    short: 'Porta-Chaves',
    description:
      'Porta-chaves personalizados com fotografias, nomes, logótipos ou mensagens especiais.',
    image: '/images/produto-portachaves.png',
    message: MSG.portachaves,
    tag: 'Lembranças',
  },
];

/** Galeria visual (mockups ilustrativos). */
export const galleryItems = [
  { id: 1, src: '/images/produto-almofada.png', alt: 'Mockup ilustrativo de almofada personalizada com design floral', caption: 'Almofada personalizada' },
  { id: 2, src: '/images/produto-caneca.png', alt: 'Mockup ilustrativo de caneca personalizada com padrão colorido', caption: 'Caneca personalizada' },
  { id: 3, src: '/images/produto-relogio.png', alt: 'Mockup ilustrativo de relógio personalizado com fotografia', caption: 'Relógio personalizado' },
  { id: 4, src: '/images/produto-carteira.png', alt: 'Mockup ilustrativo de carteira personalizada', caption: 'Carteira personalizada' },
  { id: 5, src: '/images/produto-portachaves.png', alt: 'Mockup ilustrativo de porta-chaves personalizado com fotografia', caption: 'Porta-chaves personalizado' },
  { id: 6, src: '/images/galeria-caneca-2.png', alt: 'Mockup ilustrativo de caneca personalizada com motivo de aniversário', caption: 'Caneca para aniversário' },
  { id: 7, src: '/images/galeria-almofada-2.png', alt: 'Mockup ilustrativo de almofada personalizada com mensagem', caption: 'Almofada com mensagem' },
  { id: 8, src: '/images/galeria-portachaves-2.png', alt: 'Mockup ilustrativo de porta-chaves personalizado com iniciais', caption: 'Porta-chaves com iniciais' },
];

export const occasions = [
  {
    id: 'aniversarios',
    title: 'Aniversários',
    text: 'Surpreenda com um presente feito só para essa pessoa.',
    image: '/images/ocasioes-aniversario.png',
  },
  {
    id: 'namorados',
    title: 'Dia dos Namorados',
    text: 'Fotografias e mensagens que contam a vossa história.',
    image: '/images/ocasioes-namorados.png',
  },
  {
    id: 'maes-pais',
    title: 'Dia da Mãe e do Pai',
    text: 'Uma lembrança calorosa para quem tanto nos dá.',
    image: '/images/ocasioes-maes.png',
  },
  {
    id: 'natal',
    title: 'Natal',
    text: 'Presentes personalizados para espalhar magia nas festas.',
    image: '/images/ocasioes-natal.png',
  },
  {
    id: 'casamentos',
    title: 'Casamentos',
    text: 'Lembranças únicas para celebrar o amor.',
    image: '/images/ocasioes-casamento.png',
  },
  {
    id: 'empresariais',
    title: 'Ofertas empresariais',
    text: 'Brindes com a identidade da sua marca para clientes e equipas.',
    image: '/images/ocasioes-empresarial.png',
  },
];
