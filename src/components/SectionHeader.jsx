import Reveal from './Reveal.jsx'

/**
 * Cabeçalho de secção reutilizável.
 * tone: 'light' (fundo claro) | 'dark' (fundo escuro)
 */
export default function SectionHeader({ kicker, title, subtitle, tone = 'light', align = 'center' }) {
  return (
    <Reveal className={`section-header section-header--${tone} section-header--${align}`}>
      {kicker && <span className="section-header__kicker">{kicker}</span>}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </Reveal>
  )
}
