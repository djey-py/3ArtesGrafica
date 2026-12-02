# Kujikula — Agência de Comunicação e Design

Website institucional e comercial da **Kujikula**, uma agência de comunicação e design
localizada em **Luanda, Angola**, especializada em comunicação visual, identidade de
marca, publicidade, personalização e produção de materiais promocionais.

> **Slogan:** *Aqui, se comunica.*

## 🎨 Identidade visual

- **Roxo principal:** `#900090` (cor dominante)
- **Amarelo/dourado:** `#F7C400` (destaques e contraste)
- **Branco:** `#FFFFFF`
- **Roxo escuro:** para fundos e profundidade
- **Tons neutros:** para textos e superfícies

O logótipo é composto por um símbolo geométrico branco sobre fundo roxo, implementado
como **SVG escalável** (componente `src/components/Logo.jsx`) para preservar proporções,
geometria e nitidez em qualquer resolução.

## ✨ Secções

- **Hero** — composição visual com mockups flutuantes de produtos publicitários
- **Serviços** — identidade visual, comunicação visual, vestuário e materiais corporativos
- **Expositores** — expositores publicitários reutilizáveis (de destaque)
- **Envelopamento de viaturas** — slider antes/depois + galeria
- **Bandeiras gota** — tipos de base, tamanhos e galeria
- **Cartões de visita PVC** — galeria de designs
- **Produtos personalizados** — chapéus, t-shirts, polos, capacetes, agendas, lapiseiras e garrafas
- **Identidade visual** — argumento comercial e aplicações da marca
- **Portfólio** — grelha assimétrica filtrável com exemplos ilustrativos
- **Sobre nós** — valores da agência
- **Contactos** — WhatsApp, telefones, email e localização
- **Footer** completo + botão flutuante do WhatsApp

## 🛠 Tecnologias

- **React + Vite**
- **JavaScript** com componentes `.jsx`
- **CSS3** moderno (sem framework de UI)
- **Lucide React** — ícones
- **Framer Motion** — animações
- **Swiper** — carrosséis

## 🚀 Como executar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção (gera o diretório `dist`)
npm run build

# Pré-visualizar o build de produção
npm run preview
```

## 📁 Estrutura

```
├── index.html
├── public/
│   ├── favicon.svg
│   └── images/            # imagens e mockups
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/        # componentes reutilizáveis (.jsx + .css)
    ├── data/              # conteúdo central (textos, contactos, links WhatsApp)
    └── styles/            # design system / CSS global
```

## 💬 Canal de conversação

O **WhatsApp** é o principal canal de conversão:

- **Telefone / WhatsApp principal:** +244 954 548 021
  - Link: https://wa.me/244954548021
- **Contacto alternativo:** +244 974 150 175
- **Outro contacto:** +244 928 705 956
- **Email:** vendas.kujikula@gmail.com
- **Localização:** Luanda, Angola

Todos os botões CTA do site encaminham para o WhatsApp com mensagens pré-preenchidas
por serviço.

---

© Kujikula — Agência de Comunicação e Design. Todos os direitos reservados.
