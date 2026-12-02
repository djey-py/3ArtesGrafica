import { motion } from 'framer-motion'
import {
  Palette,
  Megaphone,
  Shirt,
  Briefcase,
  ArrowRight,
  Check,
} from 'lucide-react'
import { SERVICES, WA_LINK } from '../data/content'
import './Services.css'

const ICONS = { Palette, Megaphone, Shirt, Briefcase }

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Services() {
  return (
    <section className="section services" id="servicos" aria-label="Serviços">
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
            O que fazemos
          </span>
          <h2 className="section-title">
            Soluções criativas para marcas que querem crescer.
          </h2>
          <div className="divider-yellow" />
        </motion.div>

        <motion.div
          className="services__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon]
            return (
              <motion.article
                key={service.id}
                className="service-card card-hover"
                variants={item}
              >
                <div className="service-card__media">
                  <img src={service.image} alt={`Mockup ilustrativo — ${service.title}`} loading="lazy" />
                  <span className="service-card__badge">{service.title.split(' ')[0]}</span>
                </div>
                <div className="service-card__body">
                  <div className="service-card__icon">
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                  <ul className="service-card__list">
                    {service.items.map((it) => (
                      <li key={it}>
                        <Check size={15} strokeWidth={3} />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={WA_LINK(service.wa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--roxo btn--sm service-card__cta"
                  >
                    Solicitar orçamento
                    <ArrowRight size={16} strokeWidth={2.4} />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
