import { MessageCircle } from 'lucide-react'
import { wa, WA_MESSAGES } from '../data/content.js'

/** Botão flutuante de WhatsApp — principal canal de conversão. */
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={wa(WA_MESSAGES.geral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a MJ INKTECH no WhatsApp"
    >
      <span className="wa-float__ring" aria-hidden="true" />
      <MessageCircle size={26} aria-hidden="true" />
      <span className="wa-float__tooltip">Fale connosco</span>
    </a>
  )
}
