# HN InDesigner Creative

Website em português de Angola para os serviços gráficos da InDesigner Creative e a formação profissional da Academia HN.

## Tecnologia

React 19 + Vite, JavaScript/JSX, CSS3, Lucide React, Framer Motion e Swiper. Fontes locais DM Sans e Manrope. Sem jQuery, servidor de formulários ou pagamentos simulados.

## Executar

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

O servidor aceita o preview Arena e escuta em `0.0.0.0`. O build é produzido em `dist`. O `vercel.json` configura Vite, `npm run build`, `dist` e cabeçalhos de segurança/cache.

Os testes Playwright usam Chromium distribuído pelo npm (`@sparticuz/chromium`) em Linux x64, incluindo bibliotecas NSS extraídas para uma pasta temporária. Não é necessário descarregar um browser de outro CDN. Para testar uma instância existente: `TEST_BASE_URL=https://endereco npm test`.

## Estrutura

- `src/App.jsx`: composição da página e secções institucionais/comerciais.
- `src/components/`: navegação, componentes visuais, serviços, Academia, inscrição e portfólio.
- `src/data.js`: catálogo, preços divulgados e contactos WhatsApp por área.
- `src/styles.css`: identidade visual e breakpoints de 320 px a desktop.
- `public/images/`: imagens WebP otimizadas e fontes vetoriais dos mockups.
- `tests/website.spec.js`: testes funcionais, responsividade e axe WCAG A/AA.

## Funcionalidades

- Menu mobile, âncoras e atalho para saltar para o conteúdo.
- Catálogo de serviços por categoria e orçamentos WhatsApp.
- Oferta de 50 cartões de visita laminados personalizados em PVC por **12.000 Kz**.
- Lona/vinil sem preço geral não confirmado.
- Quatro formações: Designer Gráfico **35.000 Kz**; Tráfego Pago **25.000 Kz**; Informática **35.000 Kz**; Excel Avançado **35.000 Kz**.
- Carrossel, inscrições com curso pré-selecionado e validação do nome/telefone angolano.
- Envio de dados apenas por mensagem WhatsApp, sem armazenamento local ou backend fictício.
- Portfólio com filtros e dialog nativo para ampliação, Escape, setas e retorno do foco.
- Contactos separados: gráfica **+244 931 077 852**; Academia **+244 974 709 400**.
- Animações discretas com respeito por `prefers-reduced-motion`.

## Validações editoriais pendentes

1. **Logótipos e banner oficiais não foram anexados.** A identificação atual é uma composição tipográfica provisória; não é apresentada como reprodução do logótipo original. Substituir em `Brand` quando forem fornecidos os ficheiros oficiais, sem deformações.
2. As fotografias são geradas por IA e identificadas como ilustrativas. A galeria contém mockups próprios, não trabalhos reais da empresa. Os nomes fictícios nos exemplos não são clientes anunciados.
3. **Dados bancários aguardam validação atual pela empresa e não estão publicados.** A área de inscrição oferece instruções por WhatsApp. Não publicar números bancários até confirmação explícita da Academia.
4. Os 2.500 Kz divulgados para lona/vinil não são apresentados como preço geral nem como preço “a partir de”, pois o seu enquadramento não foi confirmado.
5. Os nomes Facebook não incluem URLs oficiais confirmados. Os links são pesquisas claramente identificadas pelo nome da página. Os URLs Instagram refletem os identificadores fornecidos; a existência/titularidade dos perfis deve ser confirmada pela empresa.
6. O esquema de localização é ilustrativo. O botão pesquisa o endereço no Google Maps; não há coordenadas ou marcador exato não verificados.
7. Não foram inventados horários, duração, certificados, datas de início, estatísticas ou garantias de emprego.

## Testes

`npm test`: 12 testes, distribuídos por desktop (1440×1000) e mobile (390×844). Incluem navegação, recursos sem falhas HTTP locais, erros JavaScript, imagens, preços, destinos/mensagens WhatsApp, validação e envio do formulário com `window.open` intercetado (nenhuma mensagem real enviada), privacidade dos dados de pagamento, filtros, ampliação, carrossel, overflow a 320/375/390/768/1024/1440 px e axe WCAG 2/2.1 A/AA. Os testes não garantem conformidade integral de acessibilidade nem verificam titularidade dos contactos externos.

`npm audit`: zero vulnerabilidades na validação realizada em 1 de dezembro de 2026.

## SEO e publicação

O build inclui pré-renderização (`scripts/prerender.mjs`) de todo o conteúdo para HTML, hidratação React no browser, canonical, Open Graph, sitemap e robots. O conteúdo mantém-se legível antes de o JavaScript carregar.

Projeto Vercel: `hn-indesigner-creative`, configurado com Vite, `npm ci`, `npm run build` e `dist`.

Domínio de produção atribuído: https://hn-indesigner-creative.vercel.app/

A integração GitHub recusou a criação do novo repositório `hn-indesigner-creative` (`Resource not accessible by integration`). Até ser concedida essa permissão, o código está em https://github.com/djey-py/3ArtesGrafica/tree/arena/e388b0dc-3artesgrafica e a Vercel está ligada a esse repositório. O deploy de produção desta entrega é realizado explicitamente a partir dessa branch, sem alterar `main`. A criação/importação do repositório com o nome solicitado continua pendente de permissão.
