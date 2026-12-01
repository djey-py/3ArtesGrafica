/**
 * Teste de fumaça: renderiza a app em SSR e valida:
 * - secções essenciais presentes
 * - links WhatsApp com as mensagens corretas por produto
 * - sem erros de render
 */
import { renderToString } from 'react-dom/server';
import App from '../src/App.jsx';

const html = renderToString(<App />);

const errors = [];

// 1. Secções obrigatórias
for (const id of ['inicio', 'produtos', 'sobre', 'entregas', 'contactos', 'galeria']) {
  if (!html.includes(`id="${id}"`)) errors.push(`Secção em falta: #${id}`);
}

// 2. WhatsApp base
if (!html.includes('https://wa.me/244929782471')) {
  errors.push('Link base wa.me em falta');
}

// 3. Mensagens por produto (encodeadas)
const expectedMessages = [
  'Ol%C3%A1%2C%20SubliR%C3%A1pida!%20Gostaria%20de%20personalizar%20uma%20almofada.',
  'Ol%C3%A1%2C%20SubliR%C3%A1pida!%20Tenho%20interesse%20numa%20caneca%20personalizada.',
  'Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20rel%C3%B3gios%20personalizados.',
  'Ol%C3%A1!%20Tenho%20interesse%20nas%20carteiras%20personalizadas.',
  'Ol%C3%A1!%20Gostaria%20de%20encomendar%20porta-chaves%20personalizados.',
  'Ol%C3%A1%2C%20SubliR%C3%A1pida!%20Gostaria%20de%20conhecer%20os%20produtos%20e%20fazer%20uma%20encomenda.',
];
for (const m of expectedMessages) {
  if (!html.includes(m)) errors.push(`Mensagem WhatsApp em falta: ${decodeURIComponent(m)}`);
}

// 4. Títulos obrigatórios
const titles = [
  'Damos vida às suas ideias',
  'Personalizamos os seus momentos!',
  'A sua encomenda',
  'chega até si!',
  'A sua ideia',
  'a nossa personalização!',
  'Surpreenda quem é especial',
  'Entrega grátis em Luanda!',
];
for (const t of titles) {
  if (!html.includes(t)) errors.push(`Título/texto em falta: "${t}"`);
}

// 5. Produtos
const products = [
  'Almofadas Personalizadas',
  'Canecas Personalizadas',
  'Relógios Personalizados',
  'Carteiras Personalizadas',
  'Porta-Chaves Personalizados',
];
for (const p of products) {
  if (!html.includes(p)) errors.push(`Produto em falta: ${p}`);
}

// 6. Contactos
if (!html.includes('+244 929 782 471')) errors.push('Número de telefone em falta');
if (!html.includes('Maianga')) errors.push('Endereço em falta');
if (!html.includes('Comité da UNITA')) errors.push('Referência de localização em falta');

// 7. Imagens referenciadas (mockups)
const images = [
  '/images/hero-composition.png',
  '/images/produto-almofada.png',
  '/images/produto-caneca.png',
  '/images/produto-relogio.png',
  '/images/produto-carteira.png',
  '/images/produto-portachaves.png',
];
for (const img of images) {
  if (!html.includes(img)) errors.push(`Imagem em falta no HTML: ${img}`);
}

if (errors.length) {
  console.error('SMOKE FALHOU:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`SMOKE OK — HTML com ${html.length} caracteres, todas as validações passaram.`);
