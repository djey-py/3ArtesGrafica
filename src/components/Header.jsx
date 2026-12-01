import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Zap } from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './Header.css';

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#entregas', label: 'Entregas' },
  { href: '#contactos', label: 'Contactos' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="logo" onClick={close} aria-label="SubliRápida — início">
          <span className="logo__mark" aria-hidden="true">
            <Zap size={20} strokeWidth={2.6} />
          </span>
          <span className="logo__text">
            Subli<strong>Rápida</strong>
          </span>
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a
            className="btn btn--wa btn--sm header__cta"
            href={waLink(MSG.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Encomendar pelo WhatsApp
          </a>
          <button
            className="header__burger"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="header__mobile"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Navegação móvel">
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={close}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              className="btn btn--wa"
              href={waLink(MSG.geral)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              <MessageCircle size={18} aria-hidden="true" />
              Encomendar pelo WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
