import { motion } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
import { WA_LINK, WA_MESSAGES } from '../data/content'
import './Hero.css'

// Mockups que flutuam na composição do hero
const FLOATERS = [
  {
    image: '/images/custom-printed-pvc-business-cards-mockup-4.jpg',
    label: 'Cartões PVC',
    className: 'hero__float hero__float--1',
    delay: 0.1,
  },
  {
    image: '/images/custom-printed-t-shirts-branded-apparel--1.jpg',
    label: 'T-shirts',
    className: 'hero__float hero__float--2',
    delay: 0.25,
  },
  {
    image: '/images/custom-printed-hats-caps-branded-promoti-1.jpg',
    label: 'Chapéus',
    className: 'hero__float hero__float--3',
    delay: 0.18,
  },
  {
    image: '/images/teardrop-flag-beach-flag-outdoor-adverti-5.jpg',
    label: 'Bandeira gota',
    className: 'hero__float hero__float--4',
    delay: 0.35,
  },
  {
    image: '/images/promotional-display-stand-exhibitor-trad-5.jpg',
    label: 'Expositor',
    className: 'hero__float hero__float--5',
    delay: 0.3,
  },
  {
    image: '/images/custom-printed-thermos-flask-insulated-b-2.jpg',
    label: 'Garrafa térmica',
    className: 'hero__float hero__float--6',
    delay: 0.4,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-label="Início">
      {/* Fundo roxo com gradiente e glows decorativos */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--yellow" />
        <div className="hero__glow hero__glow--purple" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.span
            className="hero__eyebrow"
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <span className="hero__eyebrow-dot" />
            KUJIKULA — AGÊNCIA DE COMUNICAÇÃO E DESIGN
          </motion.span>

          <motion.h1
            className="hero__title"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
          >
            A sua marca merece ser vista.
            <br />
            <span className="hero__title-accent">Nós fazemos acontecer!</span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
          >
            Transformamos ideias em identidades visuais, experiências publicitárias e
            materiais personalizados que fazem a sua marca destacar-se.
          </motion.p>

          <motion.div
            className="hero__buttons"
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
          >
            <a href="#servicos" className="btn btn--amarelo btn--lg">
              Conhecer os nossos serviços
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
            <a
              href={WA_LINK(WA_MESSAGES.equipa)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--contorno btn--lg"
            >
              <Phone size={18} strokeWidth={2.2} />
              Falar com um especialista
            </a>
          </motion.div>

          <motion.p
            className="hero__signature"
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="show"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            Aqui, se comunica.
          </motion.p>
        </div>

        {/* Composição visual com mockups flutuantes */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-bg" />
          {FLOATERS.map((f, i) => (
            <motion.figure
              key={f.label}
              className={f.className}
              initial={{ opacity: 0, scale: 0.7, y: 60 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: f.delay,
                ease: 'easeOut',
                repeat: Infinity,
                repeatType: 'reverse',
                repeatDelay: 3 + i,
              }}
            >
              <img src={f.image} alt="" loading="lazy" />
              <figcaption>{f.label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Descubra</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
