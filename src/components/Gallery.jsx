import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { GALLERY } from '../data/content.js'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  const close = useCallback(() => setSelected(null), [])
  const showPrev = useCallback(
    () =>
      setSelected((current) =>
        current === null ? null : (current - 1 + GALLERY.items.length) % GALLERY.items.length,
      ),
    [],
  )
  const showNext = useCallback(
    () => setSelected((current) => (current === null ? null : (current + 1) % GALLERY.items.length)),
    [],
  )

  /* Teclado e bloqueio de scroll quando a lightbox está aberta. */
  useEffect(() => {
    if (selected === null) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') showPrev()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected, close, showPrev, showNext])

  return (
    <section id="galeria" className="section section--light gallery">
      <div className="container">
        <SectionHeader
          kicker={GALLERY.kicker}
          title={GALLERY.title}
          subtitle={GALLERY.subtitle}
          tone="light"
        />

        <div className="gallery__grid">
          {GALLERY.items.map((item, index) => (
            <Reveal key={item.src + item.title} delay={(index % 4) * 0.06}>
              <button
                type="button"
                className="gallery__item"
                onClick={() => setSelected(index)}
                aria-label={`Ampliar imagem: ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width="560"
                  height="400"
                />
                <span className="gallery__overlay">
                  <span className="gallery__expand">
                    <Expand size={17} aria-hidden="true" />
                  </span>
                  <span className="gallery__caption">
                    <span className="gallery__tag">{item.tag}</span>
                    {item.title}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Imagem ampliada"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.figure
              className="lightbox__figure"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={GALLERY.items[selected].src}
                alt={GALLERY.items[selected].alt}
              />
              <figcaption className="lightbox__caption">
                <span className="gallery__tag">{GALLERY.items[selected].tag}</span>
                {GALLERY.items[selected].title}
                <span className="lightbox__note">Exemplo ilustrativo</span>
              </figcaption>

              <button
                type="button"
                className="lightbox__close"
                onClick={close}
                aria-label="Fechar visualização ampliada"
              >
                <X size={20} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={showPrev}
                aria-label="Imagem anterior"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={showNext}
                aria-label="Imagem seguinte"
              >
                <ChevronRight size={22} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
