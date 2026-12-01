import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Gift, MessageCircle } from 'lucide-react';
import { occasions } from '../data/products.js';
import { waLink, MSG } from '../utils/whatsapp.js';
import 'swiper/css';
import 'swiper/css/pagination';
import './Occasions.css';

export default function Occasions() {
  return (
    <section className="section section--light occasions" aria-labelledby="ocasioes-title">
      <div className="container">
        <header className="section-head">
          <span className="section-kicker">
            <Gift size={14} aria-hidden="true" /> Para cada momento
          </span>
          <h2 id="ocasioes-title" className="section-title">
            Surpreenda quem é especial com{' '}
            <span className="grad-text">presentes personalizados!</span>
          </h2>
          <p className="section__subtitle">
            Aniversários, romances, festas e empresas — há uma peça certa para cada
            ocasião, pronta a levar a sua história.
          </p>
        </header>

        <Swiper
          className="occasions__swiper"
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1.15}
          centeredSlides
          pagination={{ clickable: true }}
          autoplay={{ delay: 4200, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2.1, centeredSlides: false },
            980: { slidesPerView: 3, centeredSlides: false },
            1280: { slidesPerView: 4, centeredSlides: false },
          }}
          a11y={{ enabled: true }}
        >
          {occasions.map((o) => (
            <SwiperSlide key={o.id}>
              <motion.article
                className="occasion-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="occasion-card__media">
                  <img src={o.image} alt={`Ambiente de ${o.title.toLowerCase()} com presentes`} loading="lazy" />
                </div>
                <div className="occasion-card__body">
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="occasions__cta">
          <a
            className="btn btn--wa"
            href={waLink(MSG.entrega)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Encomendar para a minha ocasião
          </a>
        </div>
      </div>
    </section>
  );
}
