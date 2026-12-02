import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, ArrowRight } from 'lucide-react'
import { CONTACTS, WA_LINK, WA_MESSAGES } from '../data/content'
import './Contactos.css'

export default function Contactos() {
  return (
    <section className="section section--roxo contactos" id="contactos" aria-label="Contactos">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow eyebrow--amarelo">
            <span className="divider-yellow" style={{ margin: 0, width: 36, height: 3 }} />
            Contactos
          </span>
          <h2 className="section-title">Vamos transformar a sua marca?</h2>
          <div className="divider-yellow" />
          <p className="section-subtitle">
            Fale diretamente com a equipa da Kujikula. Estamos disponíveis no WhatsApp para
            responder a todas as suas questões e preparar um orçamento à sua medida.
          </p>
        </motion.div>

        <div className="contactos__grid">
          {/* WhatsApp principal destacado */}
          <motion.a
            href={WA_LINK(WA_MESSAGES.orcamento)}
            target="_blank"
            rel="noopener noreferrer"
            className="contacto-card contacto-card--main"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="contacto-card__icon">
              <MessageCircle size={30} strokeWidth={2.2} />
            </span>
            <span className="contacto-card__label">WhatsApp principal</span>
            <strong className="contacto-card__value">{CONTACTS.whatsappMainDisplay}</strong>
            <span className="contacto-card__cta">
              Solicitar orçamento
              <ArrowRight size={16} strokeWidth={2.4} />
            </span>
          </motion.a>

          {/* Telefones */}
          <motion.div
            className="contacto-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="contacto-card__icon">
              <Phone size={24} strokeWidth={2.2} />
            </span>
            <span className="contacto-card__label">Contacto alternativo</span>
            <strong className="contacto-card__value">{CONTACTS.whatsappAltDisplay}</strong>
          </motion.div>

          <motion.div
            className="contacto-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="contacto-card__icon">
              <Phone size={24} strokeWidth={2.2} />
            </span>
            <span className="contacto-card__label">Outro contacto</span>
            <strong className="contacto-card__value">{CONTACTS.whatsappThirdDisplay}</strong>
          </motion.div>

          {/* Email */}
          <motion.a
            href={`mailto:${CONTACTS.email}`}
            className="contacto-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="contacto-card__icon">
              <Mail size={24} strokeWidth={2.2} />
            </span>
            <span className="contacto-card__label">Email</span>
            <strong className="contacto-card__value contacto-card__value--sm">{CONTACTS.email}</strong>
            <span className="contacto-card__cta">
              Enviar email
              <ArrowRight size={16} strokeWidth={2.4} />
            </span>
          </motion.a>

          {/* Localização */}
          <motion.div
            className="contacto-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="contacto-card__icon">
              <MapPin size={24} strokeWidth={2.2} />
            </span>
            <span className="contacto-card__label">Localização</span>
            <strong className="contacto-card__value">{CONTACTS.location}</strong>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
