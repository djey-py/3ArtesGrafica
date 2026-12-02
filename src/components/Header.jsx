import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS, WA_LINK, WA_MESSAGES } from '../data/content'
import './Header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header
      className={`header ${scrolled ? 'header--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container header__inner">
        <a href="#inicio" className="header__brand" onClick={closeMenu} aria-label="Kujikula — voltar ao início">
          <Logo size={38} variant={scrolled ? 'dark' : 'light'} />
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="header__nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a
            href={WA_LINK(WA_MESSAGES.orcamento)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--amarelo btn--sm header__cta"
          >
            <Phone size={16} strokeWidth={2.4} />
            Solicitar orçamento
          </a>
          <button
            className="header__burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="header__mobile"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="header__mobile-top">
              <Logo size={34} variant="light" />
              <button className="header__burger" onClick={closeMenu} aria-label="Fechar menu">
                <X size={26} />
              </button>
            </div>
            <nav className="header__mobile-nav" aria-label="Navegação mobile">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="header__mobile-link"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="header__mobile-cta">
              <a
                href={WA_LINK(WA_MESSAGES.orcamento)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--amarelo btn--lg"
              >
                <Phone size={18} strokeWidth={2.4} />
                Solicitar orçamento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
