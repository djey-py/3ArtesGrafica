import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard, A11y } from 'swiper/modules';
import { Images, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { galleryItems } from '../data/products.js';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Gallery.css';

export default function Gallery() {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % galleryItems.length)),
    []
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [active, close, next, prev]);

  return (
    <section id="galeria" className="section gallery" aria-labelledby="galeria-title">
      <div className="container">
        <header className="section-head">
          <span className="section-kicker">
            <Images size={14} aria-hidden="true" /> Galeria
          </span>
          <h2 id="galeria-title" className="section-title">
            Veja o que dá para <span className="grad-text">personalizar</span>
          </h2>
          <p className="section__subtitle">
            Mockups ilustrativos das nossas categorias de produto — clique para ampliar.
          </p>
        </header>

        <Swiper
          className="gallery__swiper"
          modules={[Navigation, Pagination, Keyboard, A11y]}
          spaceBetween={18}
          slidesPerView={1.2}
          navigation
          pagination={{ clickable: true }}
          keyboard={{ enabled: true }}
          breakpoints={{
            560: { slidesPerView: 2.2 },
            860: { slidesPerView: 3.2 },
            1140: { slidesPerView: 4.2 },
          }}
          a11y={{ enabled: true }}
        >
          {galleryItems.map((item, i) => (
            <SwiperSlide key={item.id}>
              <motion.button
                type="button"
                className="gallery__item"
                onClick={() => setActive(i)}
                aria-label={`Ampliar imagem: ${item.caption}`}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="gallery__overlay">
                  <ZoomIn size={22} aria-hidden="true" />
                  <span>{item.caption}</span>
                </span>
              </motion.button>
            </SwiperSlide>
          ))}
        </Swiper>

        <p className="gallery__note">
          Imagens de mockups ilustrativos — não são fotografias de trabalhos realizados.
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada: ${galleryItems[active].caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <button className="lightbox__close" onClick={close} aria-label="Fechar imagem">
              <X size={24} />
            </button>

            <button
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={28} />
            </button>

            <motion.figure
              className="lightbox__figure"
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={galleryItems[active].src} alt={galleryItems[active].alt} />
              <figcaption>
                {galleryItems[active].caption}
                <span>
                  {active + 1} / {galleryItems.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Imagem seguinte"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
