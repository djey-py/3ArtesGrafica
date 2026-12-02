import { motion } from 'framer-motion'
import { Sparkles, Award, Megaphone, ShieldCheck, Zap } from 'lucide-react'
import { VALUES, CONTACTS, WA_LINK, WA_MESSAGES } from '../data/content'
import './Sobre.css'

const ICONS = { Sparkles, Award, Megaphone, ShieldCheck, Zap }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Sobre() {
  return (
    <section className="section sobre" id="sobre" aria-label="Sobre a Kujikula">
      <div className="container">
        <div className="sobre__grid">
          <motion.div
            className="sobre__text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">
              <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
              Sobre nós
            </span>
            <h2 className="section-title">
              Somos a Kujikula. Aqui, se comunica.
            </h2>
            <p className="section-subtitle sobre__desc">
              A Kujikula é uma agência de comunicação e design dedicada a transformar ideias
              em soluções visuais. Trabalhamos para ajudar empresas e marcas a comunicar
              melhor, destacar a sua identidade e criar presença através de materiais
              publicitários e personalizados.
            </p>
            <a
              href={WA_LINK(WA_MESSAGES.equipa)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--roxo"
            >
              Falar com a equipa
            </a>
          </motion.div>

          <motion.div
            className="sobre__values"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {VALUES.map((value) => {
              const Icon = ICONS[value.icon]
              return (
                <motion.div key={value.title} className="sobre__value" variants={item}>
                  <span className="sobre__value-icon">
                    <Icon size={24} strokeWidth={2} />
                  </span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
