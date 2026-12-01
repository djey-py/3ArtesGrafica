import { motion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Truck, ExternalLink } from 'lucide-react';
import { waLink, MSG, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../utils/whatsapp.js';
import './Contact.css';

const MAP_QUERY = 'Maianga, Rua da Max, junto ao Comité da UNITA, Luanda, Angola';
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`;

export default function Contact() {
  return (
    <section id="contactos" className="section contact" aria-labelledby="contactos-title">
      <div className="container">
        <header className="section-head">
          <span className="section-kicker">
            <MessageCircle size={14} aria-hidden="true" /> Contactos
          </span>
          <h2 id="contactos-title" className="section-title">
            Vamos criar algo <span className="grad-text">especial?</span>
          </h2>
          <p className="section__subtitle">
            O canal principal de encomendas é o WhatsApp. Fale connosco e comece já a sua
            personalização.
          </p>
        </header>

        <div className="contact__grid">
          <motion.div
            className="contact__cards"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <a
              className="contact-card contact-card--wa"
              href={waLink(MSG.geral)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-card__icon" aria-hidden="true">
                <MessageCircle size={24} />
              </span>
              <div>
                <span className="contact-card__label">WhatsApp — encomendas</span>
                <strong>{WHATSAPP_NUMBER}</strong>
                <span className="contact-card__hint">Abrir conversa →</span>
              </div>
            </a>

            <a className="contact-card" href={`tel:+244929782471`}>
              <span className="contact-card__icon" aria-hidden="true">
                <Phone size={24} />
              </span>
              <div>
                <span className="contact-card__label">Telefone</span>
                <strong>+244 929 782 471</strong>
                <span className="contact-card__hint">Ligar agora →</span>
              </div>
            </a>

            <div className="contact-card">
              <span className="contact-card__icon" aria-hidden="true">
                <MapPin size={24} />
              </span>
              <div>
                <span className="contact-card__label">Localização</span>
                <strong>
                  Maianga, Rua da Max, junto ao Comité da UNITA
                </strong>
                <span className="contact-card__hint">Luanda — Angola</span>
              </div>
            </div>

            <div className="contact-card contact-card--free">
              <span className="contact-card__icon" aria-hidden="true">
                <Truck size={24} />
              </span>
              <div>
                <span className="contact-card__label">Entregas</span>
                <strong>Entrega grátis em Luanda!</strong>
                <span className="contact-card__hint">Receba a sua encomenda sem custos de entrega na cidade</span>
              </div>
            </div>

            <a
              className="btn btn--wa contact__cta"
              href={waLink(MSG.geral)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Encomendar pelo WhatsApp
            </a>
          </motion.div>

          <motion.div
            className="contact__map"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact__map-frame">
              <iframe
                title="Mapa — Gráfica SubliRápida, Maianga, Luanda"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                aria-label="Mapa da localização em Maianga, Luanda"
              />
            </div>
            <a
              className="contact__map-link"
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Abrir no Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
