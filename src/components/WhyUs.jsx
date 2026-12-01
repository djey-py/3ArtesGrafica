import { motion } from 'framer-motion';
import { Palette, Lightbulb, Gift, Truck } from 'lucide-react';
import './WhyUs.css';

const reasons = [
  {
    icon: Palette,
    title: 'Personalização',
    text: 'Produtos adaptados às suas ideias e preferências — a peça fica como você imaginou.',
  },
  {
    icon: Lightbulb,
    title: 'Criatividade',
    text: 'Transforme fotografias e ideias em produtos únicos e cheios de significado.',
  },
  {
    icon: Gift,
    title: 'Presentes especiais',
    text: 'Opções certas para diferentes ocasiões, do aniversário ao presente empresarial.',
  },
  {
    icon: Truck,
    title: 'Entrega grátis em Luanda',
    text: 'Comodidade para receber a sua encomenda, sem custos adicionais de entrega na cidade.',
  },
];

export default function WhyUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head">
          <span className="section-kicker">Porquê SubliRápida</span>
          <h2 id="why-title" className="section-title">
            Porquê escolher a <span className="grad-text">SubliRápida?</span>
          </h2>
        </header>

        <div className="why__grid">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              className="why-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="why-card__icon" aria-hidden="true">
                <r.icon size={26} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <span className="why-card__index" aria-hidden="true">
                0{i + 1}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
