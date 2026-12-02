import { motion } from 'framer-motion'
import {
  Signature,
  Palette,
  Type,
  CreditCard,
  Shirt,
  Megaphone,
  Car,
  Store,
  ArrowRight,
} from 'lucide-react'
import { IDENTITY_APPLICATIONS, WA_LINK, WA_MESSAGES } from '../data/content'
import './IdentidadeVisual.css'

const ICONS = {
  Signature,
  Palette,
  Type,
  CreditCard,
  Shirt,
  Megaphone,
  Car,
  Store,
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function IdentidadeVisual() {
  return (
    <section className="section identidade" id="identidade" aria-label="Identidade visual">
      <div className="container">
        <div className="identidade__grid">
          <motion.div
            className="identidade__visual"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="identidade__composition">
              <div className="identidade__mock identity-mock--card">
                <img src="/images/branding-identity-design-mockup-logo-pre-1.jpg" alt="" loading="lazy" />
              </div>
              <div className="identidade__mock identity-mock--shirt">
                <img src="/images/custom-printed-t-shirts-branded-apparel--1.jpg" alt="" loading="lazy" />
              </div>
              <div className="identidade__mock identity-mock--van">
                <img src="/images/vehicle-wrap-advertising-van-commercial--3.jpg" alt="" loading="lazy" />
              </div>
              <div className="identidade__logo-badge" aria-hidden="true">
                <span>K</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="identidade__content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="eyebrow">
              <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
              Identidade visual
            </span>
            <h2 className="section-title">A sua marca comunica antes mesmo de falar!</h2>
            <p className="identidade__quote">
              Uma identidade visual alinhada faz o cliente confiar em 3 segundos. A sua
              marca não vende porque não parece profissional?
            </p>
            <p className="section-subtitle">
              Uma marca visualmente consistente transmite confiança, profissionalismo e
              diferenciação. Ajudamos a construir uma identidade que represente verdadeiramente
              o seu negócio.
            </p>

            <motion.div
              className="identidade__applications"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {IDENTITY_APPLICATIONS.map((app) => {
                const Icon = ICONS[app.icon]
                return (
                  <motion.div key={app.title} className="identidade__app" variants={item}>
                    <Icon size={20} strokeWidth={2} />
                    <span>{app.title}</span>
                  </motion.div>
                )
              })}
            </motion.div>

            <a
              href={WA_LINK(WA_MESSAGES.identidade)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--roxo btn--lg"
            >
              Quero transformar a minha marca
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
