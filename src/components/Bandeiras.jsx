import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { Mountain, Crosshair, Droplets, ArrowRight, Flag } from 'lucide-react'
import { FLAG_BASES, FLAG_SCENARIOS, WA_LINK, WA_MESSAGES } from '../data/content'
import './Bandeiras.css'

const ICONS = { Mountain, Crosshair, Droplets }

export default function Bandeiras() {
  return (
    <section className="section section--dark bandeiras" id="bandeiras" aria-label="Bandeiras gota">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow eyebrow--amarelo">
            <Flag size={15} strokeWidth={2.4} />
            Bandeiras publicitárias
          </span>
          <h2 className="section-title">
            A sua marca em movimento.
            <br />
            A sua presença impossível de ignorar!
          </h2>
          <div className="divider-yellow" />
          <p className="section-subtitle">
            As bandeiras gota são suportes publicitários dinâmicos, ideais para captar a
            atenção em eventos ao ar livre, praias, stands de automóveis e frentes de loja.
          </p>
        </motion.div>

        {/* Tipos de base */}
        <div className="bandeiras__bases">
          {FLAG_BASES.map((base, i) => {
            const Icon = ICONS[base.icon]
            return (
              <motion.div
                key={base.title}
                className="bandeira-base card-hover"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <span className="bandeira-base__icon">
                  <Icon size={24} strokeWidth={2} />
                </span>
                <h3>{base.title}</h3>
                <p>{base.text}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="bandeiras__info"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            <strong>Formato distinto:</strong> o design em forma de lágrima mantém o tecido
            esticado, facilitando a leitura da mensagem.
          </p>
          <p>
            <strong>Portabilidade:</strong> estruturas leves, fáceis de montar, desmontar e
            transportar em sacos próprios.
          </p>
          <p>
            <strong>Tamanhos variados:</strong> existem alturas geralmente entre 2 metros e
            mais de 5 metros, sujeitas à disponibilidade dos modelos.
          </p>
        </motion.div>

        {/* Destaque comercial */}
        <div className="bandeiras__deposit">
          <span className="bandeiras__deposit-icon">
            <Flag size={26} strokeWidth={2.4} />
          </span>
          <p>
            Diversas opções de bandeiras para ativar a sua marca.
            <strong>Entregas imediatas!</strong>
          </p>
        </div>

        {/* Galeria */}
        <div className="bandeiras__gallery-head">
          <h3>Galeria de aplicações</h3>
        </div>

        <Swiper
          className="bandeiras__swiper"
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
          {FLAG_SCENARIOS.map((s) => (
            <SwiperSlide key={s.title} className="bandeiras__slide">
              <div className="bandeira-card card-hover">
                <img src={s.image} alt={`Mockup ilustrativo — bandeira gota ${s.title}`} loading="lazy" />
                <div className="bandeira-card__caption">{s.title}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="bandeiras__cta">
          <a
            href={WA_LINK(WA_MESSAGES.bandeiraGota)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--amarelo btn--lg"
          >
            Encomendar bandeira gota
            <ArrowRight size={18} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </section>
  )
}
