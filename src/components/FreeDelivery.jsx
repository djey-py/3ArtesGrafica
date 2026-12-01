import { motion } from 'framer-motion';
import { Truck, MapPin, MessageCircle, PackageCheck } from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './FreeDelivery.css';

export default function FreeDelivery() {
  return (
    <section id="entregas" className="section delivery" aria-labelledby="entrega-title">
      <div className="container">
        <motion.div
          className="delivery__panel"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="delivery__visual" aria-hidden="true">
            <div className="delivery__route">
              <span className="delivery__pin delivery__pin--origin">
                <PackageCheck size={22} />
              </span>
              <span className="delivery__line" />
              <span className="delivery__pin delivery__pin--dest">
                <MapPin size={22} />
              </span>
            </div>
            <img
              src="/images/entrega-luanda.png"
              alt=""
              loading="lazy"
              className="delivery__img"
            />
            <div className="delivery__badge">
              <Truck size={20} aria-hidden="true" />
              Luanda · entrega grátis
            </div>
          </div>

          <div className="delivery__copy">
            <span className="section-kicker">
              <Truck size={14} aria-hidden="true" /> Entregas
            </span>
            <h2 id="entrega-title" className="section-title">
              A sua encomenda <span className="grad-text">chega até si!</span>
            </h2>
            <p className="delivery__text">
              Na SubliRápida, a entrega é grátis em Luanda. Faça a sua encomenda e receba
              os seus produtos personalizados com comodidade.
            </p>

            <ul className="delivery__points">
              <li>
                <MapPin size={18} aria-hidden="true" />
                Entrega grátis em Luanda
              </li>
              <li>
                <PackageCheck size={18} aria-hidden="true" />
                Encomenda feita pelo WhatsApp
              </li>
              <li>
                <Truck size={18} aria-hidden="true" />
                Receba em casa ou no local combinado
              </li>
            </ul>

            <a
              className="btn btn--wa"
              href={waLink(MSG.entrega)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Fazer encomenda com entrega
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
