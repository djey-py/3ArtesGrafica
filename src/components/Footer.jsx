import { MessageCircle, Phone, MapPin, ArrowUp } from 'lucide-react'
import Logo from './Logo.jsx'
import { BRAND, NAV_LINKS, PHONES, SERVICES, wa, WA_MESSAGES } from '../data/content.js'

const SERVICE_LINKS = [
  { label: 'Impressão & personalização', href: '#servicos' },
  { label: 'Produtos personalizados', href: '#servicos' },
  { label: 'Editoração de livros', href: '#livros' },
  { label: 'Provas escolares', href: '#provas' },
  { label: 'Campanha de Natal 2026', href: '#natal' },
  { label: 'Sacos personalizados', href: '#sacos' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="light" size="md" />
          <p className="footer__tagline">{BRAND.tagline}</p>
          <p className="footer__disclaimer">
            As imagens apresentadas neste website são exemplos ilustrativos e mockups, e não
            fotografias de trabalhos efetivamente realizados pela MJ INKTECH.
          </p>
        </div>

        <nav className="footer__col" aria-label="Navegação do rodapé">
          <h3 className="footer__heading">Navegação</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3 className="footer__heading">Serviços</h3>
          <ul className="footer__links">
            {SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--contacts">
          <h3 className="footer__heading">Contactos</h3>
          <ul className="footer__contacts">
            <li>
              <a
                className="footer__contact footer__contact--wa"
                href={wa(WA_MESSAGES.geral)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp: {PHONES.whatsappMain.display}
              </a>
            </li>
            <li>
              <a className="footer__contact" href={`tel:${PHONES.alt1.tel}`}>
                <Phone size={15} aria-hidden="true" />
                {PHONES.alt1.display}
              </a>
            </li>
            <li>
              <a className="footer__contact" href={`tel:${PHONES.alt2.tel}`}>
                <Phone size={15} aria-hidden="true" />
                {PHONES.alt2.display}
              </a>
            </li>
            <li>
              <a
                className="footer__contact"
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={15} aria-hidden="true" />
                {BRAND.address}
              </a>
            </li>
          </ul>
          <a
            className="btn btn--wa btn--sm footer__wa"
            href={wa(WA_MESSAGES.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {year} <strong>MJ INKTECH</strong> — {BRAND.tagline}. Todos os direitos reservados.
          </p>
          <a href="#inicio" className="footer__top" aria-label="Voltar ao topo">
            <ArrowUp size={16} aria-hidden="true" />
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  )
}
