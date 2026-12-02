import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { Gem, Layers, Square, Repeat, Zap, ArrowRight } from 'lucide-react'
import { EXPOSITOR_FEATURES, EXPOSITOR_SCENARIOS, WA_LINK, WA_MESSAGES } from '../data/content'
import './Expositores.css'

const ICONS = { Gem, Layers, Square, Repeat }

const featuresContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const featureItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Expositores() {
  return (
    <section className="section section--roxo expositores" id="expositores" aria-label="Expositores publicitários">
      <div className="container">
        <motion.div
          className="expositores__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="eyebrow eyebrow--amarelo">
              <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
              Destaque da Kujikula
            </span>
            <h2 className="section-title">
              A sua marca em destaque, onde quer que esteja!
            </h2>
          </div>
          <div className="expositores__delivery">
            <Zap size={26} strokeWidth={2.4} />
            <span>Entregas imediatas!</span>
          </div>
        </motion.div>

        <motion.p
          className="section-subtitle expositores__text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Apresente a sua marca com expositores publicitários reutilizáveis, desenvolvidos
          para valorizar a comunicação visual da sua empresa.
        </motion.p>

        {/* Características */}
        <motion.div
          className="expositores__features"
          variants={featuresContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {EXPOSITOR_FEATURES.map((f) => {
            const Icon = ICONS[f.icon]
            return (
              <motion.div key={f.title} className="expositor-feature" variants={featureItem}>
                <span className="expositor-feature__icon">
                  <Icon size={24} strokeWidth={2} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Galeria Swiper — cenários */}
        <div className="expositores__gallery-head">
          <h3 className="expositores__gallery-title">
            Em quais espaços pode usar os nossos expositores?
          </h3>
        </div>

        <Swiper
          className="expositores__swiper"
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          autoplay={{ delay: 3000, disableOnInteraction: true, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          loop
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            560: { slidesPerView: 2, spaceBetween: 20 },
            980: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {EXPOSITOR_SCENARIOS.map((s) => (
            <SwiperSlide key={s.title} className="expositores__slide">
              <div className="expositor-card card-hover">
                <img src={s.image} alt={`Mockup ilustrativo — expositor em ${s.title}`} loading="lazy" />
                <div className="expositor-card__overlay">
                  <span>{s.title}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="expositores__cta">
          <a
            href={WA_LINK(WA_MESSAGES.expositor)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--amarelo btn--lg"
          >
            Solicitar expositor
            <ArrowRight size={18} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </section>
  )
}
