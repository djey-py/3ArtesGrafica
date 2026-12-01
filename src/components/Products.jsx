import { motion } from 'framer-motion';
import { MessageCircle, Sparkles, ArrowUpRight } from 'lucide-react';
import { products } from '../data/products.js';
import { waLink } from '../utils/whatsapp.js';
import './Products.css';

const cardVariants = {
  hidden: { opacity: 0, y: 34 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

export default function Products() {
  return (
    <section id="produtos" className="section products" aria-labelledby="produtos-title">
      <div className="container">
        <header className="section-head">
          <span className="section-kicker">
            <Sparkles size={14} aria-hidden="true" /> Os nossos produtos
          </span>
          <h2 id="produtos-title" className="section-title">
            Produtos prontos para <span className="grad-text">levar a sua marca</span>
          </h2>
          <p className="section__subtitle">
            Escolha o produto, envie a sua ideia — fotografias, nomes ou frases — e nós
            tratamos do resto. Cada peça é feita à medida do seu momento.
          </p>
        </header>

        <div className="products__grid">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              className={`product-card product-card--${p.id}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              custom={i}
            >
              <div className="product-card__media">
                <img src={p.image} alt={`Mockup ilustrativo — ${p.name}`} loading="lazy" />
                <span className="product-card__tag">{p.tag}</span>
              </div>
              <div className="product-card__body">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <a
                  className="btn btn--wa btn--sm product-card__btn"
                  href={waLink(p.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Personalizar agora: ${p.name} (abre WhatsApp)`}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Personalizar agora
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="products__note">
          Imagens de mockups ilustrativas dos produtos disponíveis. Fale connosco pelo
          WhatsApp para conhecer as opções de personalização.
        </p>
      </div>
    </section>
  );
}
