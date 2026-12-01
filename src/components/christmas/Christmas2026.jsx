import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules'
import {
  MessageCircle,
  BadgeCheck,
  Hourglass,
  Sparkles,
  Gift,
  Snowflake,
} from 'lucide-react'
import Reveal from '../Reveal.jsx'
import Logo from '../Logo.jsx'
import { CHRISTMAS, wa, WA_MESSAGES } from '../../data/content.js'

import 'swiper/css'
import 'swiper/css/pagination'

/* ---------------- Neve animada (subtil) ---------------- */

function Snowfall({ count = 44 }) {
  const reduce = useReducedMotion()
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        delay: -Math.random() * 24,
        duration: 10 + Math.random() * 14,
        opacity: 0.3 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 140,
        blur: Math.random() > 0.7 ? 1.2 : 0,
      })),
    [count],
  )

  if (reduce) return null

  return (
    <div className="xmas__snow" aria-hidden="true">
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="xmas__snowflake"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            filter: flake.blur ? `blur(${flake.blur}px)` : undefined,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            '--drift': `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

/* ---------------- Guirlanda de luzes ---------------- */

function Garland() {
  const reduce = useReducedMotion()
  const colors = ['#e5484d', '#f9c440', '#2bb673', '#38bdf8', '#e9c767']
  const bulbs = Array.from({ length: 22 }, (_, i) => ({
    color: colors[i % colors.length],
    sag: Math.sin((i / 21) * Math.PI) * 9,
    delay: (i % 5) * 0.35,
  }))

  return (
    <div className="xmas__garland" aria-hidden="true">
      {bulbs.map((bulb, i) => (
        <span
          key={i}
          className="xmas__bulb"
          style={{
            background: bulb.color,
            transform: `translateY(${bulb.sag}px)`,
            animationDelay: `${bulb.delay}s`,
            animationPlayState: reduce ? 'paused' : 'running',
          }}
        />
      ))}
    </div>
  )
}

/* ---------------- Contagem para o Natal ---------------- */

const CHRISTMAS_DAY = new Date('2026-12-25T00:00:00')

function useCountdown(target) {
  const compute = () => {
    const diff = Math.max(0, target.getTime() - Date.now())
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60,
      done: diff <= 0,
    }
  }
  const [time, setTime] = useState(compute)

  useEffect(() => {
    const id = setInterval(() => setTime(compute()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return time
}

function Countdown() {
  const time = useCountdown(CHRISTMAS_DAY)
  const units = [
    { label: 'Dias', value: time.days },
    { label: 'Horas', value: time.hours },
    { label: 'Min', value: time.minutes },
    { label: 'Seg', value: time.seconds },
  ]

  return (
    <div className="xmas-countdown" role="timer" aria-label="Contagem para o Natal">
      <span className="xmas-countdown__label">
        {time.done ? (
          'Feliz Natal da família MJ INKTECH!'
        ) : (
          <>
            <Snowflake size={14} aria-hidden="true" /> Contagem para o Natal
          </>
        )}
      </span>
      <div className="xmas-countdown__grid">
        {units.map((unit) => (
          <div key={unit.label} className="xmas-countdown__unit">
            <span className="xmas-countdown__value">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="xmas-countdown__name">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Secção principal ---------------- */

export default function Christmas2026() {
  const reduce = useReducedMotion()

  return (
    <section id="natal" className="xmas" aria-label="Campanha de Natal 2026 da MJ INKTECH">
      <Snowfall />
      <Garland />

      {/* decorações de fundo */}
      <div className="xmas__decor" aria-hidden="true">
        <span className="xmas__bokeh xmas__bokeh--1" />
        <span className="xmas__bokeh xmas__bokeh--2" />
        <span className="xmas__bokeh xmas__bokeh--3" />
        <span className="xmas__bokeh xmas__bokeh--4" />
        <Sparkles className="xmas__star xmas__star--1" size={16} />
        <Sparkles className="xmas__star xmas__star--2" size={12} />
        <Sparkles className="xmas__star xmas__star--3" size={14} />
      </div>

      <div className="container xmas__inner">
        {/* Hero da campanha */}
        <div className="xmas__hero">
          <div className="xmas__hero-content">
            <Reveal>
              <span className="xmas__kicker">
                <Gift size={15} aria-hidden="true" />
                {CHRISTMAS.kicker}
                <span className="xmas__kicker-year">{CHRISTMAS.script}</span>
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="xmas__title">{CHRISTMAS.title}</h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="xmas__subtitle">{CHRISTMAS.subtitle}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="xmas__actions">
                <a
                  className="btn btn--gold btn--lg xmas__cta"
                  href={wa(WA_MESSAGES.natal)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                  {CHRISTMAS.cta}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <Countdown />
            </Reveal>
          </div>

          <div className="xmas__hero-visual">
            <motion.div
              className="xmas__hero-frame"
              initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 26 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={CHRISTMAS.trees.image}
                alt={CHRISTMAS.trees.alt}
                width="880"
                height="660"
                loading="lazy"
                decoding="async"
              />
              <span className="xmas__hero-frame-glow" aria-hidden="true" />
            </motion.div>
            <span className="xmas__bauble xmas__bauble--1" aria-hidden="true" />
            <span className="xmas__bauble xmas__bauble--2" aria-hidden="true" />
          </div>
        </div>

        {/* Urgência comercial */}
        <Reveal delay={0.1}>
          <p className="xmas__urgency" role="note">
            <Hourglass size={17} aria-hidden="true" />
            {CHRISTMAS.urgency}
          </p>
        </Reveal>

        {/* Carrossel de produtos */}
        <div className="xmas__products">
          <Reveal>
            <h3 className="xmas__products-title">{CHRISTMAS.productsTitle}</h3>
            <p className="xmas__products-subtitle">{CHRISTMAS.productsSubtitle}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <Swiper
              modules={[Navigation, Pagination, Autoplay, Keyboard, A11y]}
              className="xmas-carousel"
              slidesPerView={1.06}
              spaceBetween={16}
              loop
              speed={700}
              grabCursor
              keyboard={{ enabled: true }}
              autoplay={
                reduce
                  ? false
                  : { delay: 4800, disableOnInteraction: false, pauseOnMouseEnter: true }
              }
              pagination={{ clickable: true }}
              navigation
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 18 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
            >
              {CHRISTMAS.products.map((product) => (
                <SwiperSlide key={product.id}>
                  <article className="xmas-card">
                    <figure className="xmas-card__media">
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        decoding="async"
                        width="560"
                        height="420"
                      />
                      {product.price && (
                        <span className="xmas-card__price">{product.price}</span>
                      )}
                    </figure>
                    <div className="xmas-card__body">
                      <h4 className="xmas-card__title">{product.name}</h4>
                      <p className="xmas-card__description">{product.description}</p>
                      <a
                        className="btn btn--gold xmas-card__cta"
                        href={wa(product.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
                        Personalizar agora
                      </a>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </Reveal>
        </div>

        {/* Destaque — Árvores de Natal */}
        <div className="xmas-trees">
          <Reveal className="xmas-trees__media">
            <div className="xmas-trees__frame">
              <img
                src={CHRISTMAS.trees.image}
                alt={CHRISTMAS.trees.alt}
                loading="lazy"
                decoding="async"
                width="760"
                height="560"
              />
              <span className="xmas-trees__frame-glow" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="xmas-trees__content">
            <span className="xmas-trees__script">{CHRISTMAS.trees.script}</span>
            <h3 className="xmas-trees__title">{CHRISTMAS.trees.title}</h3>
            <p className="xmas-trees__text">{CHRISTMAS.trees.text}</p>
            <p className="xmas-trees__highlight">
              <BadgeCheck size={19} aria-hidden="true" />
              {CHRISTMAS.trees.highlight}
            </p>
            <a
              className="btn btn--gold btn--lg"
              href={wa(WA_MESSAGES.natalArvore)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {CHRISTMAS.trees.cta}
            </a>
          </Reveal>
        </div>

        <Reveal>
          <p className="xmas__brand-note" aria-hidden="true">
            <Logo variant="light" size="sm" />
          </p>
        </Reveal>
      </div>
    </section>
  )
}
