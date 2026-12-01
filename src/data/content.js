/* ============================================================
   MJ INKTECH — Conteúdo central do website
   Todos os textos, contactos e mensagens de WhatsApp num só lugar.
   ============================================================ */

export const BRAND = {
  name: 'MJ INKTECH',
  tagline: 'Soluções em Impressão & Tecnologia',
  address: 'Luanda — Cazenga, Avenida Deolinda Rodrigues, próximo ao Shoprite do Palanca',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Avenida Deolinda Rodrigues, Palanca, Cazenga, Luanda, Angola'),
}

/* Números — funções não confirmadas: apenas o WhatsApp principal é
   usado para conversão; os restantes são apresentados como contactos. */
export const PHONES = {
  whatsappMain: { display: '+244 954 150 979', tel: '+244954150979' },
  alt1: { display: '953 412 018', tel: '+244953412018' },
  alt2: { display: '938 101 808', tel: '+244938101808' },
}

export const WA_NUMBER = '244954150979'

/** Constrói um link wa.me com mensagem pré-preenchida. */
export const wa = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`

export const WA_MESSAGES = {
  geral: 'Olá, MJ INKTECH! Gostaria de solicitar um orçamento.',
  impressao: 'Olá, MJ INKTECH! Gostaria de solicitar um orçamento para impressão e personalização de materiais gráficos.',
  produtos: 'Olá, MJ INKTECH! Tenho interesse em produtos personalizados (chávenas, t-shirts, quadros e outros).',
  natal: 'Olá! Tenho interesse nos produtos de Natal 2026.',
  natalArvore: 'Olá! Gostaria de encomendar uma árvore de Natal personalizada.',
  natalBolas: 'Olá! Tenho interesse nas bolas e enfeites de Natal personalizados.',
  natalTshirts: 'Olá! Tenho interesse nas t-shirts natalícias personalizadas.',
  natalQuadros: 'Olá! Tenho interesse nos quadros digitais em MDF e PVC personalizados.',
  natalChavenas: 'Olá! Tenho interesse nas chávenas natalícias personalizadas.',
  natalSacolas: 'Olá! Tenho interesse nas sacolas personalizadas para presentes e divulgação.',
  sacos: 'Olá, MJ INKTECH! Gostaria de personalizar sacos para a minha marca.',
  provas: 'Olá! Gostaria de solicitar um orçamento para impressão de provas escolares.',
  provasConfirmar: 'Olá! Gostaria de confirmar o preço aplicável à impressão de provas para a minha escola.',
  livros: 'Olá! Tenho interesse na produção de livros e gostaria de receber um orçamento.',
}

/* ---------------- Navegação ---------------- */

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'natal', label: 'Natal 2026', highlight: true },
  { id: 'sacos', label: 'Sacos' },
  { id: 'provas', label: 'Provas Escolares' },
  { id: 'livros', label: 'Livros' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'contactos', label: 'Contactos' },
]

/* ---------------- Hero ---------------- */

export const HERO = {
  badge: 'Gráfica & Personalização em Luanda',
  titleStart: 'Transformamos ideias em',
  titleHighlight: 'soluções impressas.',
  text: 'Personalizamos diversos tipos de materiais gráficos para empresas, escolas, negócios e momentos especiais.',
  phoneContacts: ['953 412 018', '938 101 808'],
  whatsappChip: 'WhatsApp: 954 150 979',
  image: '/images/hero-products.jpg',
  floating: [
    { icon: 'printer', label: 'Impressão & Personalização', delay: 0 },
    { icon: 'palette', label: 'Design à sua medida', delay: 1.4 },
    { icon: 'book', label: 'Editoração de livros', delay: 2.6 },
  ],
  marquee: [
    'Sacolas personalizadas',
    'Cartões de visita',
    'Chávenas',
    'T-shirts',
    'Livros & manuais',
    'Quadros digitais',
    'Bolas de Natal',
    'Árvores de Natal',
    'Embalagens',
    'Provas escolares',
  ],
}

/* ---------------- Serviços ---------------- */

export const SERVICES = [
  {
    id: 'impressao',
    icon: 'printer',
    title: 'Impressão & Personalização',
    description:
      'Materiais gráficos com acabamento profissional para a sua empresa, escola ou evento.',
    image: '/images/services-printing.jpg',
    alt: 'Imprensa de impressão em gráfica com folhas impressas em cores vivas',
    items: [
      'Impressão de materiais gráficos',
      'Sacos personalizados',
      'Personalização de embalagens',
      'Cartões e materiais de identificação',
      'Impressão de provas escolares',
    ],
    cta: 'Pedir orçamento',
    message: WA_MESSAGES.impressao,
  },
  {
    id: 'produtos',
    icon: 'shirt',
    title: 'Produtos Personalizados',
    description:
      'Presentes e materiais que levam a sua marca ou memória especial para o dia a dia.',
    image: '/images/services-custom.jpg',
    alt: 'Chávenas e t-shirts personalizadas sobre uma mesa de trabalho',
    items: [
      'Chávenas personalizadas',
      'T-shirts temáticas',
      'Bolas e enfeites de Natal',
      'Árvores de Natal personalizadas',
      'Quadros digitais em MDF e PVC',
      'Sacolas de plástico, tecido e papel',
    ],
    cta: 'Personalizar agora',
    message: WA_MESSAGES.produtos,
  },
  {
    id: 'livros-servico',
    icon: 'book',
    title: 'Editoração & Produção de Livros',
    description:
      'Da preparação do conteúdo ao acabamento final, cuidamos de todo o processo.',
    image: '/images/services-books.jpg',
    alt: 'Livros impressos, manuais e cadernos produzidos em gráfica',
    items: [
      'Paginação e formatação',
      'Design de capas',
      'Impressão de livros e manuais escolares',
      'Produção de cadernos de exercícios',
      'Impressão frente e verso',
      'Encadernação e acabamento',
    ],
    cta: 'Pedir orçamento',
    message: WA_MESSAGES.livros,
  },
]

/* ---------------- Natal 2026 ---------------- */

export const CHRISTMAS = {
  kicker: 'Campanha Especial',
  script: 'Natal 2026',
  title: 'Este Natal, transforme momentos em memórias inesquecíveis!',
  subtitle:
    'Personalize cada detalhe com as suas fotografias, nomes e o estilo da sua família ou empresa. Na MJ INKTECH, damos vida aos seus presentes de Natal.',
  cta: 'Personalizar o meu Natal',
  urgency: 'Garanta já a sua encomenda antes que a agenda de Natal feche!',
  productsTitle: 'Presentes que ficam na memória',
  productsSubtitle:
    'Escolha o produto, envie-nos as suas fotografias ou nomes e nós tratamos do resto.',
  products: [
    {
      id: 'bolas',
      name: 'Bolas e Enfeites Personalizados',
      description: 'Personalizados com fotografias de familiares, amigos ou pessoas especiais.',
      image: '/images/xmas-baubles.jpg',
      alt: 'Bolas de Natal brancas e douradas personalizadas com fotografias',
      message: WA_MESSAGES.natalBolas,
    },
    {
      id: 'arvores',
      name: 'Árvores de Natal Personalizadas',
      description: 'Árvores decoradas com luzes LED, nomes e fotografias.',
      image: '/images/xmas-tree.jpg',
      alt: 'Árvore de Natal decorada com luzes LED e enfeites personalizados',
      message: WA_MESSAGES.natalArvore,
    },
    {
      id: 'tshirts',
      name: 'T-Shirts Natalícias',
      description: 'T-shirts temáticas para famílias, casais, grupos e empresas.',
      image: '/images/xmas-tshirts.jpg',
      alt: 'T-shirts vermelhas natalícias com grafismos de rena empilhadas',
      message: WA_MESSAGES.natalTshirts,
    },
    {
      id: 'quadros',
      name: 'Quadros Digitais MDF e PVC',
      description: 'Quadros personalizados com fotografias e mensagens especiais.',
      price: 'A partir de 3.000 Kz',
      image: '/images/xmas-frame.jpg',
      alt: 'Quadro digital em MDF com fotografia personalizada e decoração de Natal',
      message: WA_MESSAGES.natalQuadros,
    },
    {
      id: 'chavenas',
      name: 'Chávenas Natalícias',
      description: 'Presentes personalizados para familiares, amigos e colaboradores.',
      image: '/images/xmas-mugs.jpg',
      alt: 'Chávena branca com desenho natalício acompanhada de ramos de pinheiro',
      message: WA_MESSAGES.natalChavenas,
    },
    {
      id: 'sacolas',
      name: 'Sacolas Personalizadas',
      description: 'Modelos em plástico, tecido e papel, para presentes e divulgação de marcas.',
      image: '/images/xmas-bags.jpg',
      alt: 'Sacolas de papel em tons de Natal com laços dourados',
      message: WA_MESSAGES.natalSacolas,
    },
  ],
  trees: {
    script: 'Edição exclusiva',
    title: 'Este Natal, a sua árvore vai ser única!',
    text: 'Imagine uma árvore de Natal com o seu nome, a sua fotografia e uma decoração especial. Escolha o tamanho e personalize ao seu gosto!',
    highlight: 'As encomendas para o Natal 2026 já estão abertas!',
    cta: 'Encomendar árvore de Natal',
    image: '/images/xmas-trees-hero.jpg',
    alt: 'Árvore de Natal personalizada, iluminada, com presentes embrulhados com laços dourados',
  },
}

/* ---------------- Sacos personalizados ---------------- */

export const BAGS = {
  kicker: 'Embalagens com identidade',
  title: 'A sua marca merece ser vista!',
  subtitle: 'Destaque o seu negócio com os nossos sacos personalizados.',
  benefits: [
    'Personalização com a identidade da sua marca.',
    'Ideais para lojas, boutiques, restaurantes, eventos e empresas.',
    'Diferentes tamanhos e modelos.',
    'Uma excelente forma de divulgar o seu negócio.',
  ],
  note: 'Imagens ilustrativas com identidades gráficas fictícias — criamos mockups reais com a identidade da sua marca antes da produção.',
  images: [
    { src: '/images/bags-mockup-1.jpg', alt: 'Mockup ilustrativo de sacos de papel kraft com identidade gráfica fictícia' },
    { src: '/images/bags-mockup-2.jpg', alt: 'Mockup ilustrativo de sacola de tecido e saco de plástico com logótipo fictício' },
  ],
  cta: 'Personalizar sacos pelo WhatsApp',
  support: 'A sua marca em cada embalagem!',
  strongCta: 'Faça já a sua encomenda!',
  message: WA_MESSAGES.sacos,
}

/* ---------------- Provas escolares ---------------- */

export const SCHOOL = {
  kicker: 'Para escolas e instituições de ensino',
  title: 'Escolas, as vossas provas estão connosco!',
  text: 'A MJ INKTECH é a sua gráfica parceira das escolas. Oferecemos soluções de impressão de provas, testes, exames e fichas de avaliação.',
  image: '/images/school-print.jpg',
  alt: 'Pilha de provas escolares impressas e resmas de papel em gráfica',
  normal: {
    title: 'Preços normais',
    rows: [
      { format: 'A4', price: '20 Kz/folha' },
      { format: 'A3', price: '40 Kz/folha' },
    ],
  },
  special: {
    title: 'Preços especiais',
    condition: 'A partir de 2 caixas do mesmo formato ou impressão frente e verso',
    rows: [
      { format: 'A4', price: '15 Kz/folha' },
      { format: 'A3', price: '35 Kz/folha' },
    ],
  },
  a3: {
    title: 'Condições específicas — impressão A3',
    rows: [
      { format: 'Preto e branco, a partir de 5 caixas', price: '35 Kz/folha' },
      { format: 'Preto e branco, menos de 5 caixas', price: '45 Kz/folha' },
      { format: 'Impressão a cores', price: '30 Kz/lado' },
    ],
  },
  warning:
    'Existem condições comerciais diferentes para a impressão A3 e para volumes especiais. Não misturamos preços: confirme sempre pelo WhatsApp o valor aplicável ao seu trabalho, indicando o formato, o número de folhas ou caixas e se a impressão é frente e verso.',
  cta: 'Solicitar orçamento para a minha escola',
  message: WA_MESSAGES.provas,
  confirmMessage: WA_MESSAGES.provasConfirmar,
}

/* ---------------- Livros ---------------- */

export const BOOKS = {
  kicker: 'Editoração & produção',
  title: 'O seu livro merece uma boa apresentação!',
  text: 'Da preparação do conteúdo à impressão e acabamento, a MJ INKTECH oferece soluções para autores, professores, escolas e instituições.',
  items: [
    'Paginação e formatação de livros',
    'Impressão de livros e manuais escolares',
    'Produção de cadernos de exercícios',
    'Criação e design de capas',
    'Impressão frente e verso',
    'Encadernação e acabamento',
    'Produção em pequenas e grandes quantidades',
  ],
  pricingNote:
    'Os preços são definidos sob orçamento, conforme o número de páginas, formato, quantidade e acabamento.',
  image: '/images/books.jpg',
  imageAlt: 'Livros impressos com capas personalizadas e encadernação profissional',
  cta: 'Solicitar orçamento para livros',
  message: WA_MESSAGES.livros,
}

/* ---------------- Sobre ---------------- */

export const ABOUT = {
  kicker: 'Sobre a MJ INKTECH',
  title: 'Transformamos ideias em soluções impressas.',
  paragraphs: [
    'A MJ INKTECH é uma gráfica especializada em soluções de impressão, personalização e produção gráfica, sediada em Luanda — Cazenga.',
    'Combinamos criatividade e tecnologia para produzir materiais com qualidade, acabamento cuidadoso e o cuidado de quem entende que cada detalhe representa a marca ou o momento do nosso cliente.',
  ],
  values: [
    { icon: 'palette', title: 'Criatividade', text: 'Designs e soluções adaptadas a cada projeto.' },
    { icon: 'badge', title: 'Qualidade', text: 'Impressão e acabamento com atenção ao detalhe.' },
    { icon: 'wand', title: 'Personalização', text: 'Do logótipo à fotografia, tudo ao seu gosto.' },
    { icon: 'handshake', title: 'Compromisso', text: 'Acompanhamento próximo e compromisso com o cliente.' },
  ],
  audiences: ['Particulares', 'Empresas', 'Escolas e instituições de ensino'],
  image: '/images/about-shop.jpg',
  imageAlt: 'Equipa de gráfica a preparar materiais impressos personalizados',
}

/* ---------------- Galeria ---------------- */

export const GALLERY = {
  kicker: 'Portfólio',
  title: 'O que podemos imprimir para si',
  subtitle:
    'Exemplos ilustrativos das nossas categorias de produção. As imagens apresentadas são mockups e referências visuais — não fotografias de projetos efetivamente realizados.',
  items: [
    { title: 'Sacolas e sacos personalizados', tag: 'Sacos', src: '/images/bags-mockup-1.jpg', alt: 'Exemplo ilustrativo de sacos de papel personalizados' },
    { title: 'Cartões de visita', tag: 'Identidade', src: '/images/gallery-cards.jpg', alt: 'Exemplo ilustrativo de cartões de visita premium' },
    { title: 'Chávenas personalizadas', tag: 'Presentes', src: '/images/gallery-mugs.jpg', alt: 'Exemplo ilustrativo de chávenas cerâmicas personalizadas' },
    { title: 'Bolas de Natal', tag: 'Natal 2026', src: '/images/xmas-baubles.jpg', alt: 'Exemplo ilustrativo de bolas de Natal personalizadas com fotografias' },
    { title: 'Árvores de Natal', tag: 'Natal 2026', src: '/images/xmas-trees-hero.jpg', alt: 'Exemplo ilustrativo de árvore de Natal decorada e iluminada' },
    { title: 'T-shirts personalizadas', tag: 'Têxteis', src: '/images/xmas-tshirts.jpg', alt: 'Exemplo ilustrativo de t-shirts temáticas personalizadas' },
    { title: 'Quadros digitais', tag: 'Decoração', src: '/images/xmas-frame.jpg', alt: 'Exemplo ilustrativo de quadro digital em MDF personalizado' },
    { title: 'Livros e cadernos', tag: 'Editoração', src: '/images/books.jpg', alt: 'Exemplo ilustrativo de livros e cadernos impressos' },
    { title: 'Provas escolares', tag: 'Escolas', src: '/images/school-print.jpg', alt: 'Exemplo ilustrativo de provas escolares impressas' },
    { title: 'Embalagens e sacolas', tag: 'Embalagens', src: '/images/bags-mockup-2.jpg', alt: 'Exemplo ilustrativo de embalagens e sacolas com identidade de marca' },
  ],
}

/* ---------------- Contactos ---------------- */

export const CONTACTS = {
  kicker: 'Fale connosco',
  title: 'Estamos prontos para o seu próximo projeto',
  text: 'Escolha o canal mais cómodo e envie-nos a sua encomenda ou pedido de orçamento.',
  cards: [
    {
      kind: 'whatsapp',
      title: 'WhatsApp principal',
      note: 'Canal divulgado nas campanhas comerciais',
      number: '954 150 979',
      action: 'Iniciar conversa',
    },
    {
      kind: 'phone',
      title: 'Contacto adicional',
      note: 'Presente na imagem promocional da gráfica',
      number: '953 412 018',
      action: 'Ligar agora',
    },
    {
      kind: 'phone',
      title: 'Contacto adicional',
      note: 'Presente na imagem promocional da gráfica',
      number: '938 101 808',
      action: 'Ligar agora',
    },
  ],
  disclaimer:
    'Os três números foram divulgados em materiais diferentes e a sua função não foi confirmada. Para encomendas e campanhas, utilize preferencialmente o WhatsApp principal.',
}
