import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WA_LINK, WA_MESSAGES } from '../data/content'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={WA_LINK(WA_MESSAGES.orcamento)}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-float"
          aria-label="Falar com a Kujikula no WhatsApp"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <span className="wa-float__pulse" aria-hidden="true" />
          <MessageCircle size={28} strokeWidth={2.4} />
          <span className="wa-float__text">Falar no WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
