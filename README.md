# MJ INKTECH — Soluções em Impressão & Tecnologia

Website oficial da **MJ INKTECH**, gráfica em Luanda (Cazenga) — impressão, personalização e produção gráfica.

## Tecnologias

- [React 18](https://react.dev) + [Vite 5](https://vitejs.dev)
- JavaScript com componentes `.jsx`
- [Lucide React](https://lucide.dev) — ícones
- [Framer Motion](https://www.framer.com/motion/) — animações
- [Swiper](https://swiperjs.com) — carrosséis
- CSS3 moderno (mobile-first)

## Estrutura

```
src/
  components/       Componentes reutilizáveis
    christmas/      Campanha de Natal 2026 (secção especial)
  data/
    content.js      Todo o conteúdo, contactos e mensagens de WhatsApp
  styles/           CSS por secção
public/
  images/           Imagens otimizadas (npm run optimize-images)
```

## Desenvolvimento

```bash
npm install
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção (dist/)
npm run preview      # pré-visualizar o build
npm run optimize-images  # re-otimizar imagens com sharp
```

## Deploy

Configurado para Vercel: framework **Vite**, build `npm run build`, diretório de publicação `dist`.

## Notas de conteúdo

- Canal principal de conversão: WhatsApp **+244 954 150 979** (`wa.me/244954150979`), com mensagens pré-preenchidas por secção.
- Os preços apresentados são exatamente os fornecidos pela empresa; condições A3 e especiais estão em blocos separados.
- As imagens do website são **exemplos ilustrativos / mockups** e não fotografias de trabalhos realizados — essa indicação está visível na galeria, nos sacos e no rodapé.
- O logótipo atual é um **placeholder vetorial** (`src/components/Logo.jsx` + `public/favicon.svg`): substituir pelo logótipo oficial sem alterar proporções.
