// ============================================================
// KUJIKULA — Conteúdo central do website
// (dados separados do conteúdo visual para fácil manutenção)
// ============================================================

export const CONTACTS = {
  whatsappMain: '244954548021',
  whatsappMainDisplay: '+244 954 548 021',
  whatsappAlt: '244974150175',
  whatsappAltDisplay: '+244 974 150 175',
  whatsappThird: '244928705956',
  whatsappThirdDisplay: '+244 928 705 956',
  email: 'vendas.kujikula@gmail.com',
  location: 'Luanda, Angola',
}

export const WA_LINK = (text) =>
  `https://wa.me/${CONTACTS.whatsappMain}?text=${encodeURIComponent(text)}`

// Mensagens pré-preenchidas por serviço
export const WA_MESSAGES = {
  generic: 'Olá, Kujikula! Gostaria de solicitar um orçamento.',
  services: 'Olá, Kujikula! Gostaria de solicitar um orçamento.',
  expositores:
    'Olá, Kujikula! Gostaria de solicitar um orçamento para expositores publicitários reutilizáveis.',
  expositor:
    'Olá, Kujikula! Tenho interesse nos expositores reutilizáveis e gostaria de solicitar um orçamento.',
  envelopamento:
    'Olá! Tenho interesse no envelopamento de uma viatura e gostaria de solicitar um orçamento.',
  bandeiras: 'Olá! Gostaria de conhecer os modelos e tamanhos disponíveis de bandeiras gota.',
  bandeiraGota: 'Olá! Gostaria de conhecer os modelos e tamanhos disponíveis de bandeiras gota.',
  cartoes: 'Olá, Kujikula! Gostaria de encomendar cartões de visita personalizados em PVC.',
  identidade: 'Olá! Gostaria de desenvolver a identidade visual da minha marca.',
  produtos: 'Olá! Gostaria de conhecer os produtos personalizados disponíveis.',
  orcamento: 'Olá, Kujikula! Gostaria de solicitar um orçamento.',
  equipa: 'Olá, Kujikula! Gostaria de falar com a equipa.',
}

// Navegação
export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Contactos', href: '#contactos' },
]

// Serviços
export const SERVICES = [
  {
    id: 'identidade',
    title: 'Identidade Visual e Branding',
    icon: 'Palette',
    image: '/images/branding-identity-design-mockup-logo-pre-1.jpg',
    description:
      'Criamos identidades visuais que transmitem confiança, profissionalismo e personalidade à sua marca.',
    items: [
      'Criação de logótipos',
      'Desenvolvimento de identidade visual',
      'Aplicação da identidade em materiais de comunicação',
      'Criação de conceitos visuais para empresas',
    ],
    wa: WA_MESSAGES.identidade,
  },
  {
    id: 'comunicacao',
    title: 'Comunicação Visual e Publicidade',
    icon: 'Megaphone',
    image: '/images/promotional-display-stand-exhibitor-trad-1.jpg',
    description:
      'Suportes publicitários de impacto para que a sua marca seja vista em qualquer espaço, evento ou viatura.',
    items: [
      'Expositores publicitários',
      'Bandeiras gota',
      'Aplicação de lona',
      'Envelopamento de viaturas',
      'Materiais de divulgação',
      'Suportes publicitários para eventos e empresas',
    ],
    wa: WA_MESSAGES.services,
  },
  {
    id: 'vestuario',
    title: 'Personalização de Vestuário',
    icon: 'Shirt',
    image: '/images/custom-printed-t-shirts-branded-apparel--1.jpg',
    description:
      'Vestuário personalizado com a identidade da sua marca, ideal para equipas, campanhas e eventos.',
    items: [
      'T-shirts personalizadas',
      'Polos personalizados',
      'Chapéus personalizados',
      'Coletes personalizados',
    ],
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'corporativo',
    title: 'Materiais Corporativos',
    icon: 'Briefcase',
    image: '/images/custom-printed-pvc-business-cards-mockup-1.jpg',
    description:
      'Materiais corporativos personalizados para valorizar a imagem da sua empresa no dia a dia.',
    items: [
      'Cartões de visita em PVC',
      'Agendas personalizadas',
      'Lapiseiras personalizadas',
      'Garrafas térmicas personalizadas',
      'Capacetes de obra personalizados',
    ],
    wa: WA_MESSAGES.services,
  },
]

// Expositores
export const EXPOSITOR_FEATURES = [
  { icon: 'Gem', title: 'Estrutura de ferro', text: 'Robusta e durável, pensada para múltiplos usos.' },
  { icon: 'Layers', title: 'Revestimento em PVC de 5 mm', text: 'Superfície lisa e de alta qualidade para impressão.' },
  { icon: 'Square', title: 'Autocolante laminado', text: 'Acabamento protetor que garante durabilidade.' },
  { icon: 'Repeat', title: 'Estrutura reutilizável', text: 'Recolocável em diferentes eventos e espaços.' },
]

export const EXPOSITOR_SCENARIOS = [
  {
    title: 'Lojas',
    image: '/images/promotional-display-stand-exhibitor-trad-2.jpg',
  },
  {
    title: 'Stands comerciais',
    image: '/images/promotional-display-stand-exhibitor-trad-3.jpg',
  },
  {
    title: 'Eventos',
    image: '/images/promotional-display-stand-exhibitor-trad-4.jpg',
  },
  {
    title: 'Feiras',
    image: '/images/promotional-display-stand-exhibitor-trad-5.jpg',
  },
  {
    title: 'Espaços empresariais',
    image: '/images/promotional-display-stand-exhibitor-trad-1.jpg',
  },
]

// Envelopamento
export const VEHICLE_SHOWCASE = [
  {
    title: 'Carrinha comercial envelopada',
    image: '/images/vehicle-wrap-advertising-van-commercial--1.jpg',
  },
  {
    title: 'Viaturas empresariais',
    image: '/images/vehicle-wrap-advertising-van-commercial--3.jpg',
  },
  {
    title: 'Aplicações gráficas nas laterais',
    image: '/images/vehicle-wrap-advertising-van-commercial--2.webp',
  },
  {
    title: 'Identidade visual em veículos',
    image: '/images/vehicle-wrap-advertising-van-commercial--4.webp',
  },
]

// Bandeiras gota
export const FLAG_BASES = [
  {
    icon: 'Mountain',
    title: 'Espetos para terra ou areia',
    text: 'Para fixação em superfícies exteriores, como terra e areia.',
  },
  {
    icon: 'Crosshair',
    title: 'Bases em cruz',
    text: 'Para espaços interiores, oferecendo estabilidade em pavimentos.',
  },
  {
    icon: 'Droplets',
    title: 'Bases de enchimento',
    text: 'Com enchimento de água ou areia para maior estabilidade no exterior.',
  },
]

export const FLAG_SCENARIOS = [
  { title: 'Em eventos', image: '/images/teardrop-flag-beach-flag-outdoor-adverti-1.jpg' },
  { title: 'Frente de lojas', image: '/images/teardrop-flag-beach-flag-outdoor-adverti-2.jpg' },
  { title: 'Em stands', image: '/images/teardrop-flag-beach-flag-outdoor-adverti-3.jpg' },
  { title: 'Espaços exteriores', image: '/images/teardrop-flag-beach-flag-outdoor-adverti-4.jpg' },
  { title: 'Formatos e tamanhos', image: '/images/teardrop-flag-beach-flag-outdoor-adverti-5.jpg' },
]

// Cartões de visita PVC
export const CARD_SHOWCASE = [
  { title: 'Design minimalista', image: '/images/custom-printed-pvc-business-cards-mockup-2.jpg' },
  { title: 'Design empresarial', image: '/images/custom-printed-pvc-business-cards-mockup-3.jpg' },
  { title: 'Identidade visual moderna', image: '/images/custom-printed-pvc-business-cards-mockup-4.jpg' },
  { title: 'Composições gráficas', image: '/images/custom-printed-pvc-business-cards-mockup-5.jpg' },
]

// Produtos personalizados
export const PRODUCTS = [
  {
    id: 'chapeus',
    title: 'Chapéus personalizados',
    desc: 'Chapéus com aplicação da identidade visual de marcas, empresas e eventos.',
    image: '/images/custom-printed-hats-caps-branded-promoti-2.png',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'tshirts',
    title: 'T-shirts personalizadas',
    desc: 'Vestuário personalizado para empresas, campanhas, equipas e eventos.',
    image: '/images/custom-printed-t-shirts-branded-apparel--2.jpg',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'polos',
    title: 'Polos personalizados',
    desc: 'Polos com identidade visual para uniformização de equipas e empresas.',
    image: '/images/branded-polo-shirts-corporate-uniform-mo-1.jpg',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'capacetes',
    title: 'Capacetes de obra personalizados',
    desc: 'Capacetes personalizados para identificação visual e comunicação de marcas.',
    image: '/images/custom-printed-safety-helmet-hard-hat-br-1.jpg',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'agendas',
    title: 'Agendas personalizadas',
    desc: 'Agendas com identidade visual, nomes e elementos gráficos personalizados.',
    image: '/images/custom-printed-notebook-journal-branded--3.jpg',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'lapiseiras',
    title: 'Lapiseiras personalizadas',
    desc: 'Materiais promocionais para empresas, eventos e campanhas.',
    image: '/images/branded-pens-promotional-pen-custom-logo-2.jpg',
    wa: WA_MESSAGES.produtos,
  },
  {
    id: 'garrafas',
    title: 'Garrafas térmicas personalizadas',
    desc: 'Garrafas com personalização visual para ofertas, empresas e brindes.',
    image: '/images/custom-printed-thermos-flask-insulated-b-1.jpg',
    wa: WA_MESSAGES.produtos,
  },
]

// Portfólio — exemplos ilustrativos (mockups profissionais)
export const PORTFOLIO_CATEGORIES = [
  'Todos',
  'Branding e identidade visual',
  'Expositores',
  'Envelopamento de viaturas',
  'Cartões PVC',
  'Vestuário personalizado',
  'Bandeiras publicitárias',
  'Materiais corporativos',
]

export const PORTFOLIO_ITEMS = [
  {
    title: 'Identidade visual completa',
    category: 'Branding e identidade visual',
    image: '/images/branding-identity-design-mockup-logo-pre-2.jpg',
    span: 'lg',
  },
  {
    title: 'Expositor para feira',
    category: 'Expositores',
    image: '/images/promotional-display-stand-exhibitor-trad-1.jpg',
    span: 'sm',
  },
  {
    title: 'Carrinha envelopada',
    category: 'Envelopamento de viaturas',
    image: '/images/vehicle-wrap-advertising-van-commercial--3.jpg',
    span: 'sm',
  },
  {
    title: 'Cartão de visita PVC',
    category: 'Cartões PVC',
    image: '/images/custom-printed-pvc-business-cards-mockup-1.jpg',
    span: 'lg',
  },
  {
    title: 'Uniforme da equipa',
    category: 'Vestuário personalizado',
    image: '/images/custom-printed-t-shirts-branded-apparel--1.jpg',
    span: 'sm',
  },
  {
    title: 'Bandeira gota em evento',
    category: 'Bandeiras publicitárias',
    image: '/images/teardrop-flag-beach-flag-outdoor-adverti-1.jpg',
    span: 'sm',
  },
  {
    title: 'Kit corporativo',
    category: 'Materiais corporativos',
    image: '/images/custom-printed-notebook-journal-branded--4.jpg',
    span: 'lg',
  },
  {
    title: 'Chapéu de marca',
    category: 'Vestuário personalizado',
    image: '/images/custom-printed-hats-caps-branded-promoti-1.jpg',
    span: 'sm',
  },
]

// Valores (Sobre nós)
export const VALUES = [
  {
    icon: 'Sparkles',
    title: 'Criatividade',
    text: 'Soluções visuais originais, criadas à medida de cada marca e objetivo.',
  },
  {
    icon: 'Award',
    title: 'Identidade',
    text: 'Identidades consistentes e fortes, que representam verdadeiramente o negócio.',
  },
  {
    icon: 'Megaphone',
    title: 'Comunicação',
    text: 'Mensagens que chegam, são vistas e ficam na memória do público.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Qualidade',
    text: 'Acabamentos e materiais de qualidade, pensados para durar.',
  },
  {
    icon: 'Zap',
    title: 'Diferenciação',
    text: 'Marcas que se destacam no mercado e fazem a diferença.',
  },
]

// Identidade visual aplicada
export const IDENTITY_APPLICATIONS = [
  { title: 'Criação de logótipos', icon: 'Signature' },
  { title: 'Paletas de cores', icon: 'Palette' },
  { title: 'Tipografia', icon: 'Type' },
  { title: 'Cartões de visita', icon: 'CreditCard' },
  { title: 'Aplicações em uniformes', icon: 'Shirt' },
  { title: 'Materiais publicitários', icon: 'Megaphone' },
  { title: 'Identidade em viaturas', icon: 'Car' },
  { title: 'Espaços comerciais', icon: 'Store' },
]
