import { Check, Printer, Shirt, BookOpen, MessageCircle, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { SERVICES, wa } from '../data/content.js'

const ICONS = {
  printer: Printer,
  shirt: Shirt,
  book: BookOpen,
}

export default function Services() {
  return (
    <section id="servicos" className="section section--light services">
      <div className="container">
        <SectionHeader
          kicker="Os nossos serviços"
          title="Tudo o que a sua ideia precisa, impresso com qualidade"
          subtitle="Da imagem da sua marca aos materiais da sua escola e aos presentes que ficam na memória — produzimos com acabamento profissional."
          tone="light"
        />

        <div className="services__grid">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] || Printer
            return (
              <Reveal key={service.id} delay={index * 0.12} className="service-card">
                <div className="service-card__media">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="640"
                    height="430"
                    decoding="async"
                  />
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>
                  <ul className="service-card__list">
                    {service.items.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--wa service-card__cta"
                    href={wa(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    {service.cta}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
