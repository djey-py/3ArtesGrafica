import { motion } from 'framer-motion';
import {
  Camera,
  Type,
  MessageSquareHeart,
  PenTool,
  Building2,
  MessageCircle,
} from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './Customize.css';

const possibilities = [
  {
    icon: Camera,
    title: 'Fotografias especiais',
    text: 'Transforme as suas memórias favoritas em peças únicas.',
  },
  {
    icon: Type,
    title: 'Nomes',
    text: 'Almofadas, canecas e porta-chaves com o nome de quem ama.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Frases e mensagens',
    text: 'Dedicatorias e palavras que tornam o presente inesquecível.',
  },
  {
    icon: PenTool,
    title: 'Designs exclusivos',
    text: 'Crie uma composição gráfica à medida do seu gosto.',
  },
  {
    icon: Building2,
    title: 'Identidade de empresas',
    text: 'Leve o logótipo e as cores da sua marca para os produtos.',
  },
];

export default function Customize() {
  return (
    <section className="section customize" aria-labelledby="customize-title">
      <div className="container customize__inner">
        <div className="customize__visual">
          <motion.div
            className="customize__img customize__img--main"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/images/personalize-composition.png"
              alt="Composição ilustrativa de produtos personalizados com fotografias, nomes e mensagens"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            className="customize__float customize__float--1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <img src="/images/produto-caneca.png" alt="" loading="lazy" />
            <span>Com o seu nome</span>
          </motion.div>
          <motion.div
            className="customize__float customize__float--2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <img src="/images/produto-portachaves.png" alt="" loading="lazy" />
            <span>Com a sua foto</span>
          </motion.div>
        </div>

        <div className="customize__copy">
          <span className="section-kicker">
            <PenTool size={14} aria-hidden="true" /> Personalize ao seu gosto
          </span>
          <h2 id="customize-title" className="section-title">
            Um presente comum torna-se{' '}
            <span className="grad-text">inesquecível</span> quando é personalizado!
          </h2>
          <p className="section__subtitle customize__lead">
            Junte fotografias, nomes e mensagens a produtos para o dia a dia — o resultado
            é uma peça com significado, feita só para si ou para quem vai receber.
          </p>

          <ul className="customize__list">
            {possibilities.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <span className="customize__icon" aria-hidden="true">
                  <item.icon size={20} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <a
            className="btn btn--wa customize__cta"
            href={waLink(MSG.personalizar)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Quero personalizar o meu produto
          </a>
        </div>
      </div>
    </section>
  );
}
