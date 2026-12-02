import { motion } from 'framer-motion'
import { ArrowRight, Package } from 'lucide-react'
import { PRODUCTS, WA_LINK } from '../data/content'
import './Produtos.css'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Produtos() {
  return (
    <section className="section section--roxo produtos" id="produtos" aria-label="Produtos personalizados">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow eyebrow--amarelo">
            <Package size={15} strokeWidth={2.4} />
            Produtos personalizados
          </span>
          <h2 className="section-title">Personalize o seu produto com a identidade da marca</h2>
          <div className="divider-yellow" />
          <p className="section-subtitle">
            Mateiras de qualidade para empresas, campanhas, equipas e eventos — com a
            identidade visual que representa a sua marca.
          </p>
        </motion.div>

        <motion.div
          className="produtos__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {PRODUCTS.map((product) => (
            <motion.article
              key={product.id}
              className="produto-card card-hover"
              variants={item}
            >
              <div className="produto-card__media">
                <img src={product.image} alt={`Mockup ilustrativo — ${product.title}`} loading="lazy" />
              </div>
              <div className="produto-card__body">
                <h3>{product.title}</h3>
                <p>{product.desc}</p>
                <a
                  href={WA_LINK(product.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--amarelo btn--sm produto-card__cta"
                >
                  Solicitar orçamento
                  <ArrowRight size={16} strokeWidth={2.4} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
