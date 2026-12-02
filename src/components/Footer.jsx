import { MessageCircle, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS, CONTACTS, WA_LINK, WA_MESSAGES, SERVICES, PRODUCTS } from '../data/content'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" aria-label="Rodapé">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={40} variant="light" />
          <p className="footer__slogan">Aqui, se comunica.</p>
          <p className="footer__desc">
            Agência de comunicação e design dedicada a transformar ideias em soluções
            visuais para marcas que querem destacar-se.
          </p>
          <div className="footer__contacts">
            <a href={WA_LINK(WA_MESSAGES.orcamento)} target="_blank" rel="noopener noreferrer" className="footer__contact">
              <MessageCircle size={17} strokeWidth={2.2} />
              {CONTACTS.whatsappMainDisplay}
            </a>
            <a href={`mailto:${CONTACTS.email}`} className="footer__contact">
              <Mail size={17} strokeWidth={2.2} />
              {CONTACTS.email}
            </a>
            <span className="footer__contact">
              <MapPin size={17} strokeWidth={2.2} />
              {CONTACTS.location}
            </span>
          </div>
        </div>

        <div className="footer__col">
          <h4>Navegação</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Serviços</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href="#servicos">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Produtos</h4>
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <a href="#produtos">{p.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} Kujikula — Agência de Comunicação e Design. Todos os direitos reservados.</p>
          <a href="#inicio" className="footer__top">
            <ArrowUp size={16} strokeWidth={2.4} />
            Voltar ao início
          </a>
        </div>
      </div>
    </footer>
  )
}
