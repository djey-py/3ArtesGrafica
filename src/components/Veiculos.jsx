import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { ArrowRight, Car, Layers, BadgeCheck } from 'lucide-react'
import { VEHICLE_SHOWCASE, WA_LINK, WA_MESSAGES } from '../data/content'
import './Veiculos.css'

function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [containerRef, setContainerRef] = useState(null)

  const update = (clientX) => {
    const el = containerRef
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(98, Math.max(2, pct)))
  }

  return (
    <div
      className="beforeafter"
      ref={setContainerRef}
      onMouseDown={(e) => {
        setDragging(true)
        update(e.clientX)
      }}
      onMouseMove={(e) => dragging && update(e.clientX)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchStart={(e) => update(e.touches[0].clientX)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      {/* Antes */}
      <img className="beforeafter__img beforeafter__img--before" src="/images/van-plain.png" alt="Viatura sem identidade visual — antes" />
      <span className="beforeafter__tag beforeafter__tag--before">Antes</span>

      {/* Depois */}
      <div className="beforeafter__after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img className="beforeafter__img" src="/images/vehicle-wrap-advertising-van-commercial--1.jpg" alt="Viatura envelopada com identidade visual — depois" />
      </div>
      <span className="beforeafter__tag beforeafter__tag--after">Depois</span>

      {/* Divisor */}
      <div className="beforeafter__divider" style={{ left: `${pos}%` }}>
        <div className="beforeafter__handle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l-4 6 4 6M15 6l4 6-4 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function Veiculos() {
  return (
    <section className="section veiculos" id="envelopamento" aria-label="Envelopamento de viaturas">
      <div className="container">
        <div className="veiculos__grid">
          <motion.div
            className="veiculos__text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">
              <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
              Envelopamento e identidade visual
            </span>
            <h2 className="section-title">
              Transforme a sua viatura numa poderosa ferramenta de publicidade!
            </h2>
            <p className="section-subtitle">
              O envelopamento de viaturas e a aplicação de identidade visual ajudam a
              transformar veículos em espaços de comunicação para a sua marca.
            </p>

            <ul className="veiculos__points">
              <li>
                <Car size={18} strokeWidth={2.2} />
                <span>Carrinhas comerciais envelopadas</span>
              </li>
              <li>
                <BadgeCheck size={18} strokeWidth={2.2} />
                <span>Viaturas empresariais</span>
              </li>
              <li>
                <Layers size={18} strokeWidth={2.2} />
                <span>Aplicações gráficas nas laterais</span>
              </li>
              <li>
                <BadgeCheck size={18} strokeWidth={2.2} />
                <span>Identidade visual em veículos</span>
              </li>
              <li>
                <Car size={18} strokeWidth={2.2} />
                <span>Mockups de antes e depois</span>
              </li>
            </ul>

            <a
              href={WA_LINK(WA_MESSAGES.envelopamento)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--roxo btn--lg"
            >
              Quero personalizar a minha viatura
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
          </motion.div>

          <motion.div
            className="veiculos__visual"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <BeforeAfter />
            <p className="veiculos__note">
              <BadgeCheck size={15} strokeWidth={2.5} />
              Imagens ilustrativas de mockups
            </p>
          </motion.div>
        </div>

        {/* Galeria */}
        <motion.div
          className="veiculos__gallery"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={22}
            autoplay={{ delay: 3200, disableOnInteraction: true, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            loop
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              980: { slidesPerView: 4, spaceBetween: 22 },
            }}
          >
            {VEHICLE_SHOWCASE.map((v) => (
              <SwiperSlide key={v.title} className="veiculos__swiper-slide">
                <div className="veiculos__slide card-hover">
                  <img src={v.image} alt={`Mockup ilustrativo — ${v.title}`} loading="lazy" />
                  <div className="veiculos__slide-caption">{v.title}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
