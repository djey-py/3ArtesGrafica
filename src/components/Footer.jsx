import { Zap, MessageCircle, MapPin, Truck, Phone } from 'lucide-react';
import { waLink, MSG, WHATSAPP_NUMBER } from '../utils/whatsapp.js';
import './Footer.css';

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#entregas', label: 'Entregas' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contactos', label: 'Contactos' },
];

const productLinks = [
  { href: '#produtos', label: 'Almofadas Personalizadas' },
  { href: '#produtos', label: 'Canecas Personalizadas' },
  { href: '#produtos', label: 'Relógios Personalizados' },
  { href: '#produtos', label: 'Carteiras Personalizadas' },
  { href: '#produtos', label: 'Porta-Chaves Personalizados' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#inicio" className="footer__logo" aria-label="SubliRápida — início">
            <span className="footer__mark" aria-hidden="true">
              <Zap size={20} strokeWidth={2.6} />
            </span>
            <span>
              Subli<strong>Rápida</strong>
            </span>
          </a>
          <p>
            Gráfica especializada na produção e personalização de brindes e produtos
            personalizados — almofadas, canecas, relógios, carteiras e porta-chaves.
          </p>
          <a
            className="footer__wa"
            href={waLink(MSG.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            {WHATSAPP_NUMBER}
          </a>
        </div>

        <nav className="footer__col" aria-label="Navegação no rodapé">
          <h3>Navegação</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Produtos no rodapé">
          <h3>Produtos</h3>
          <ul>
            {productLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Contactos &amp; Entregas</h3>
          <ul className="footer__info">
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>
                Maianga, Rua da Max, junto ao Comité da UNITA
                <br />
                Luanda — Angola
              </span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href="tel:+244929782471">+244 929 782 471</a>
            </li>
            <li className="footer__free">
              <Truck size={16} aria-hidden="true" />
              <span>Entrega grátis em Luanda!</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {new Date().getFullYear()} Gráfica SubliRápida. Todos os direitos
            reservados.
          </p>
          <p className="footer__disclaimer">
            Imagens de mockups ilustrativos — não representam trabalhos realizados.
          </p>
        </div>
      </div>
    </footer>
  );
}
