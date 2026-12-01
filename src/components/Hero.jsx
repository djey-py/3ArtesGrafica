import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Truck, Sparkles } from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './Hero.css';

const float = (delay) => ({
  animate: { y: [0, -14, 0] },
  transition: { duration: 5.5, repeat: Infinity, delay, ease: 'easeInOut' },
});

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.span
            className="hero__badge"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles size={15} aria-hidden="true" />
            Gráfica de personalização em Luanda
          </motion.span>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Damos vida às suas ideias.{' '}
            <span className="grad-text">Personalizamos os seus momentos!</span>
          </motion.h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            Transforme os seus presentes e objetos do dia a dia em peças únicas. Na
            SubliRápida, personalizamos produtos para oferecer, surpreender e eternizar
            momentos especiais.
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
          >
            <a href="#produtos" className="btn btn--primary">
              Explorar produtos
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost"
              href={waLink(MSG.geral)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Fazer encomenda
            </a>
          </motion.div>

          <motion.div
            className="hero__free"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.5 }}
          >
            <span className="hero__free-icon" aria-hidden="true">
              <Truck size={22} />
            </span>
            <div>
              <strong>Entrega grátis em Luanda!</strong>
              <span>Receba a sua encomenda personalizada com comodidade.</span>
            </div>
          </motion.div>
        </div>

        {/* Composição visual de mockups */}
        <div className="hero__stage" aria-hidden="true">
          <motion.div className="hero__halo" {...float(0)} />

          <motion.figure className="hero__card hero__card--main" {...float(0.2)}>
            <img
              src="/images/hero-composition.png"
              alt=""
              width="640"
              height="640"
              loading="eager"
            />
          </motion.figure>

          <motion.div className="hero__chip hero__chip--1" {...float(1.1)}>
            <img src="/images/produto-caneca.png" alt="" width="120" height="120" />
            <span>Canecas</span>
          </motion.div>

          <motion.div className="hero__chip hero__chip--2" {...float(1.8)}>
            <img src="/images/produto-almofada.png" alt="" width="120" height="120" />
            <span>Almofadas</span>
          </motion.div>

          <motion.div className="hero__chip hero__chip--3" {...float(2.4)}>
            <img src="/images/produto-relogio.png" alt="" width="120" height="120" />
            <span>Relógios</span>
          </motion.div>

          <motion.div className="hero__chip hero__chip--4" {...float(0.8)}>
            <img src="/images/produto-carteira.png" alt="" width="120" height="120" />
            <span>Carteiras</span>
          </motion.div>

          <motion.div className="hero__chip hero__chip--5" {...float(2.9)}>
            <img src="/images/produto-portachaves.png" alt="" width="120" height="120" />
            <span>Porta-chaves</span>
          </motion.div>

          <motion.div className="hero__pill" {...float(1.5)}>
            <span className="hero__pill-dot" />
            Mockups ilustrativos dos produtos
          </motion.div>
        </div>
      </div>

      <div className="hero__fade" aria-hidden="true" />
    </section>
  );
}
