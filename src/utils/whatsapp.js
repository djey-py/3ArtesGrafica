const BASE = 'https://wa.me/244929782471';

/** Constrói o link de WhatsApp com mensagem pré-preenchida. */
export function waLink(message) {
  return `${BASE}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_NUMBER = '+244 929 782 471';
export const WHATSAPP_DISPLAY = '929 782 471';

export const MSG = {
  geral: 'Olá, SubliRápida! Gostaria de conhecer os produtos e fazer uma encomenda.',
  almofadas: 'Olá, SubliRápida! Gostaria de personalizar uma almofada.',
  canecas: 'Olá, SubliRápida! Tenho interesse numa caneca personalizada.',
  relogios: 'Olá! Gostaria de saber mais sobre os relógios personalizados.',
  carteiras: 'Olá! Tenho interesse nas carteiras personalizadas.',
  portachaves: 'Olá! Gostaria de encomendar porta-chaves personalizados.',
  personalizar: 'Olá, SubliRápida! Quero personalizar um produto. Podem ajudar-me?',
  entrega: 'Olá, SubliRápida! Gostaria de fazer uma encomenda com entrega grátis em Luanda.',
};
