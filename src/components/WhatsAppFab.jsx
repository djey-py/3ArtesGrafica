import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { waLink, MSG } from '../utils/whatsapp.js';
import './WhatsAppFab.css';

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fab"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <a
            className="fab__link"
            href={waLink(MSG.geral)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar no WhatsApp com a SubliRápida"
          >
            <span className="fab__pulse" aria-hidden="true" />
            <MessageCircle size={28} aria-hidden="true" />
            <span className="fab__label">Encomendar</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
