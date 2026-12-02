import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/content'
import './Portfolio.css'

export default function Portfolio() {
  const [active, setActive] = useState('Todos')

  const filtered =
    active === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === active)

  return (
    <section className="section portfolio" id="portfolio" aria-label="Portfólio">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">
            <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
            Portfólio
          </span>
          <h2 className="section-title">Ideias que ganham vida. Marcas que ganham destaque.</h2>
          <div className="divider-yellow" />
          <p className="section-subtitle">
            Exemplos ilustrativos de soluções visuais — mockups profissionais criados para
            demonstrar as possibilidades de aplicação da identidade visual.
          </p>
        </motion.div>

        {/* Filtros */}
        <div className="portfolio__filters" role="tablist" aria-label="Categorias de portfólio">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`portfolio__filter ${active === cat ? 'portfolio__filter--active' : ''}`}
              onClick={() => setActive(cat)}
              role="tab"
              aria-selected={active === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grelha assimétrica */}
        <motion.div className="portfolio__grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.title}
                className={`portfolio__item portfolio__item--${item.span}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <img src={item.image} alt={`Mockup ilustrativo — ${item.title}`} loading="lazy" />
                <div className="portfolio__overlay">
                  <span className="portfolio__cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <span className="portfolio__zoom">
                    <ZoomIn size={16} strokeWidth={2.4} />
                    Ver
                  </span>
                  <a
                    href="https://wa.me/244954548021"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio__link"
                    aria-label={`Solicitar orçamento para ${item.title}`}
                  >
                    <ArrowUpRight size={18} strokeWidth={2.4} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
