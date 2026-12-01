import { motion, useReducedMotion } from 'framer-motion'
import { Phone, MessageCircle, Printer, Palette, BookOpen, Sparkles, ChevronDown, MapPin } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { HERO, PHONES, wa, WA_MESSAGES } from '../data/content.js'

const FLOAT_ICONS = {
  printer: Printer,
  palette: Palette,
  book: BookOpen,
}

function FloatCard({ icon, label, delay, reduce }) {
  const Icon = FLOAT_ICONS[icon] || Printer
  return (
    <motion.div
      className="hero__float-card"
      animate={reduce ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <span className="hero__float-icon" aria-hidden="true">
        <Icon size={17} />
      </span>
      {label}
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="inicio" className="hero" aria-label="Apresentação da MJ INKTECH">
      {/* Fundo decorativo */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__blob hero__blob--blue" />
        <div className="hero__blob hero__blob--red" />
        <div className="hero__blob hero__blob--green" />
        <div className="hero__dots" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal>
            <span className="hero__badge">
              <MapPin size={14} aria-hidden="true" />
              {HERO.badge}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="hero__title">
              {HERO.titleStart}{' '}
              <span className="hero__title-highlight">{HERO.titleHighlight}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="hero__text">{HERO.text}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="hero__actions">
              <a
                className="btn btn--primary btn--lg"
                href={wa(WA_MESSAGES.geral)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Solicitar orçamento
              </a>
              <a className="btn btn--ghost btn--lg" href="#servicos">
                Explorar serviços
                <ChevronDown size={18} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="hero__contacts">
              {HERO.phoneContacts.map((number) => (
                <a
                  key={number}
                  className="hero__contact-chip"
                  href={`tel:${number.replace(/\s/g, '')}`}
                >
                  <Phone size={15} aria-hidden="true" />
                  {number}
                </a>
              ))}
              <a
                className="hero__contact-chip hero__contact-chip--wa"
                href={wa(WA_MESSAGES.geral)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                {HERO.whatsappChip}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__image-frame"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <img
              src={HERO.image}
              alt="Composição de produtos gráficos personalizados: sacos, chávenas, cartões e caixas impressas"
              width="880"
              height="880"
              fetchPriority="high"
            />
            <div className="hero__image-glow" aria-hidden="true" />
          </motion.div>

          <FloatCard icon="printer" label={HERO.floating[0].label} delay={HERO.floating[0].delay} reduce={reduce} />
          <FloatCard icon="palette" label={HERO.floating[1].label} delay={HERO.floating[1].delay} reduce={reduce} />
          <FloatCard icon="book" label={HERO.floating[2].label} delay={HERO.floating[2].delay} reduce={reduce} />

          <div className="hero__spark hero__spark--1" aria-hidden="true"><Sparkles size={18} /></div>
          <div className="hero__spark hero__spark--2" aria-hidden="true"><Sparkles size={14} /></div>
        </div>
      </div>

      {/* Faixa marquee */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...HERO.marquee, ...HERO.marquee].map((item, i) => (
            <span key={i} className="hero__marquee-item">
              <Sparkles size={13} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
