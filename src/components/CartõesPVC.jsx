import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { ArrowRight, CreditCard } from 'lucide-react'
import { CARD_SHOWCASE, WA_LINK, WA_MESSAGES } from '../data/content'
import './CartõesPVC.css'

export default function CartõesPVC() {
  return (
    <section className="section cartoes" id="cartoes" aria-label="Cartões de visita PVC">
      <div className="container">
        <div className="cartoes__grid">
          <motion.div
            className="cartoes__text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">
              <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
              Cartões de visita PVC
            </span>
            <h2 className="section-title">A primeira impressão da sua marca começa aqui!</h2>
            <p className="section-subtitle">
              Cartões de visita personalizados para transmitir profissionalismo, valorizar a
              sua identidade visual e facilitar o contacto com os seus clientes.
            </p>
            <ul className="cartoes__list">
              <li>Designs minimalistas</li>
              <li>Designs empresariais</li>
              <li>Cartões com identidade visual moderna</li>
              <li>Diferentes composições gráficas</li>
            </ul>
            <a
              href={WA_LINK(WA_MESSAGES.cartoes)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--roxo btn--lg"
            >
              Solicitar cartões de visita
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
          </motion.div>

          <motion.div
            className="cartoes__visual"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <Swiper
              className="cartoes__swiper"
              modules={[Autoplay, Pagination]}
              spaceBetween={18}
              autoplay={{ delay: 2800, disableOnInteraction: true, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
              loop
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 14 },
                560: { slidesPerView: 2, spaceBetween: 16 },
              }}
            >
              {CARD_SHOWCASE.map((c) => (
                <SwiperSlide key={c.title} className="cartoes__slide">
                  <div className="cartoes__card card-hover">
                    <img src={c.image} alt={`Mockup ilustrativo — ${c.title}`} loading="lazy" />
                    <div className="cartoes__card-caption">
                      <CreditCard size={16} strokeWidth={2.2} />
                      {c.title}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
