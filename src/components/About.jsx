import { motion } from 'framer-motion';
import { HeartHandshake, MessageCircle } from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './About.css';

export default function About() {
  return (
    <section id="sobre" className="section section--light about" aria-labelledby="sobre-title">
      <div className="container about__inner">
        <div className="about__copy">
          <span className="section-kicker">
            <HeartHandshake size={14} aria-hidden="true" /> Sobre nós
          </span>
          <h2 id="sobre-title" className="section-title">
            A sua ideia, <span className="grad-text">a nossa personalização!</span>
          </h2>
          <p className="about__text">
            A Gráfica SubliRápida dedica-se à personalização de produtos que transformam
            ideias, fotografias e mensagens em presentes e objetos especiais. Quer
            surpreender alguém ou personalizar algo para si? Estamos prontos para ajudar.
          </p>
          <a
            className="btn btn--primary"
            href={waLink(MSG.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Falar com a equipa
          </a>
        </div>

        <motion.div
          className="about__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55 }}
        >
          <img
            src="/images/sobre.png"
            alt="Ambiente criativo de personalização de produtos com fotografias e designs"
            loading="lazy"
          />
          <div className="about__float">
            <strong>Ideia → Produto</strong>
            <span>Do conceito à peça personalizada</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
