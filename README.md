# Gráfica SubliRápida — Website

Website premium e responsivo da **Gráfica SubliRápida** (Maianga, Luanda — Angola):
personalização de almofadas, canecas, relógios, carteiras e porta-chaves, com
conversão de encomendas via WhatsApp.

## Links

- **Website publicado (Vercel):** https://grafica-sublirapida.vercel.app
- **Código (GitHub):** https://github.com/djey-py/3ArtesGrafica/tree/grafica-sublirapida
- **WhatsApp:** [+244 929 782 471](https://wa.me/244929782471)

## Stack

- React 18 + Vite
- JavaScript (`.jsx`)
- CSS3 moderno (variáveis, grid, gradientes, mask)
- Lucide React — ícones
- Framer Motion — animações
- Swiper — carrosséis

## Desenvolvimento

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção -> dist/
npm run preview  # pré-visualizar o build
```

## Estrutura

```
src/
├── App.jsx              # composição das secções
├── components/          # componentes reutilizáveis (.jsx + .css)
├── data/products.js     # produtos, ocasiões e galeria
├── styles/global.css    # design system global
└── utils/whatsapp.js    # links e mensagens pré-preenchidas
```

## WhatsApp

- Número: **+244 929 782 471** — https://wa.me/244929782471
- Mensagens específicas por produto e por secção.

## Nota sobre imagens

As imagens do site são **mockups ilustrativos** dos produtos — não são fotografias
de trabalhos realizados.

## Deploy

Build: `npm run build` · Diretório: `dist` · Framework: Vite (React).
