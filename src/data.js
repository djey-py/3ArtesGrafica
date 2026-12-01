export const numbers = { creative: "244931077852", academy: "244974709400" };
export const whatsapp = (area, message) =>
  `https://wa.me/${numbers[area]}?text=${encodeURIComponent(message)}`;
export const cardMessage =
  "Olá! Tenho interesse nos 50 cartões de visita laminados personalizados em PVC por 12.000 Kz. Gostaria de fazer uma encomenda.";
export const courses = [
  {
    name: "Designer Gráfico",
    price: "35.000",
    category: "CRIATIVIDADE",
    image: "design",
    description:
      "Dê forma às suas ideias e desenvolva competências em design gráfico.",
    message: "Olá! Gostaria de me inscrever na formação de Designer Gráfico.",
  },
  {
    name: "Tráfego Pago",
    price: "25.000",
    category: "MARKETING",
    image: "marketing",
    description: "Explore a publicidade digital e a promoção de negócios.",
    message: "Olá! Tenho interesse na formação de Tráfego Pago.",
  },
  {
    name: "Informática",
    price: "35.000",
    category: "TECNOLOGIA",
    image: "computer",
    description:
      "Desenvolva competências informáticas para o seu dia a dia profissional.",
    message: "Olá! Gostaria de obter informações sobre Informática.",
  },
  {
    name: "Excel Avançado",
    price: "35.000",
    category: "PRODUTIVIDADE",
    image: "excel",
    description:
      "Evolua na utilização de folhas de cálculo e ferramentas de produtividade.",
    message: "Olá! Tenho interesse na formação de Excel Avançado.",
  },
];
export const otherCourses = [
  "Marketing Digital",
  "Contabilidade",
  "Secretariado Executivo",
  "Secretariado Informatizado",
];
export const services = [
  {
    name: "Criação de logótipos",
    category: "Design e identidade visual",
    image: "logos",
    description: "Uma identidade visual com personalidade para a sua marca.",
  },
  {
    name: "Flyers profissionais",
    category: "Design e identidade visual",
    image: "flyers",
    description: "Comunicação criativa para divulgar o seu negócio.",
  },
  {
    name: "Design gráfico",
    category: "Design e identidade visual",
    image: "design",
    description: "Soluções visuais que dão forma às suas ideias.",
  },
  {
    name: "Consultoria de marketing",
    category: "Design e identidade visual",
    image: "marketing",
    description: "Orientação para comunicar e posicionar o seu negócio.",
  },
  {
    name: "Cartões de visita laminados",
    category: "Impressão e personalização",
    image: "cards",
    description: "A sua marca apresentada com profissionalismo e identidade.",
  },
  {
    name: "Passes de identidade em PVC",
    category: "Impressão e personalização",
    image: "passes",
    description: "Identificação personalizada para a sua equipa.",
  },
  {
    name: "Aplicação de lonas",
    category: "Impressão e personalização",
    image: "signage",
    description: "Mais presença para a comunicação do seu estabelecimento.",
  },
  {
    name: "Aplicação de vinil",
    category: "Impressão e personalização",
    image: "signage",
    description: "Dê uma nova expressão às suas vitrines e espaços.",
  },
  {
    name: "Aplicação de lona normal",
    category: "Impressão e personalização",
    image: "signage",
    description: "Comunicação visual à medida da sua necessidade.",
  },
  {
    name: "Personalização de T-shirts",
    category: "Impressão e personalização",
    image: "shirts",
    description: "Vista as ideias, as cores e a identidade da sua marca.",
  },
  {
    name: "Personalização de coletes",
    category: "Impressão e personalização",
    image: "vests",
    description: "Identidade visual também no vestuário da sua equipa.",
  },
  {
    name: "Patrocínio de páginas",
    category: "Marketing e serviços digitais",
    image: "marketing",
    description: "Divulgação digital para dar visibilidade à sua página.",
  },
  {
    name: "Consultoria de marketing",
    category: "Marketing e serviços digitais",
    image: "marketing",
    description: "Apoio na comunicação e promoção do seu negócio.",
  },
  {
    name: "Criação de conta Visa",
    category: "Marketing e serviços digitais",
    image: "computer",
    description:
      "Consulte as condições deste serviço. Sem promessa de aprovação ou de funcionalidades bancárias.",
  },
];
export const portfolio = [
  { name: "Cartões de visita", image: "cards", category: "Cartões de visita" },
  { name: "Uma ideia. Outra dimensão.", image: "flyers", category: "Flyers" },
  {
    name: "Identidades com personalidade",
    image: "logos",
    category: "Logótipos",
  },
  {
    name: "Marcas que se fazem notar",
    image: "signage",
    category: "Lonas e vinil",
  },
  { name: "Criatividade para vestir", image: "shirts", category: "T-shirts" },
  { name: "A identidade da sua equipa", image: "vests", category: "Coletes" },
  { name: "Identificação com design", image: "passes", category: "Passes PVC" },
];
