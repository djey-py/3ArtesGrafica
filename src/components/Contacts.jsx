import { MessageCircle, Phone, MapPin, ArrowUpRight, Info } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { CONTACTS, PHONES, BRAND, wa, WA_MESSAGES } from '../data/content.js'

export default function Contacts() {
  return (
    <section id="contactos" className="section section--dark contacts">
      <div className="container">
        <SectionHeader
          kicker={CONTACTS.kicker}
          title={CONTACTS.title}
          subtitle={CONTACTS.text}
          tone="dark"
        />

        <div className="contacts__grid">
          {CONTACTS.cards.map((card) => (
            <Reveal key={card.number} className="contact-card">
              {card.kind === 'whatsapp' ? (
                <span className="contact-card__icon contact-card__icon--wa" aria-hidden="true">
                  <MessageCircle size={22} />
                </span>
              ) : (
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
              )}

              <h3 className="contact-card__title">{card.title}</h3>
              <p className="contact-card__note">{card.note}</p>
              <p className="contact-card__number">{card.number}</p>

              {card.kind === 'whatsapp' ? (
                <a
                  className="btn btn--wa"
                  href={wa(WA_MESSAGES.geral)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {card.action}
                </a>
              ) : (
                <a className="btn btn--ghost" href={`tel:${card.number.replace(/\s/g, '')}`}>
                  <Phone size={16} aria-hidden="true" />
                  {card.action}
                </a>
              )}
            </Reveal>
          ))}

          <Reveal delay={0.12} className="contact-card contact-card--address">
            <span className="contact-card__icon contact-card__icon--map" aria-hidden="true">
              <MapPin size={22} />
            </span>
            <h3 className="contact-card__title">Localização</h3>
            <p className="contact-card__address">{BRAND.address}</p>
            <a
              className="btn btn--ghost"
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Google Maps
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="contacts__disclaimer">
            <Info size={15} aria-hidden="true" />
            {CONTACTS.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
