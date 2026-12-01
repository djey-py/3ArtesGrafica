import { MessageCircle, GraduationCap, AlertCircle, Table2 } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { SCHOOL, wa } from '../data/content.js'

function PriceTable({ title, rows, condition, featured = false }) {
  return (
    <div className={`price-card ${featured ? 'price-card--featured' : ''}`}>
      <h3 className="price-card__title">{title}</h3>
      {condition && <p className="price-card__condition">{condition}</p>}
      <table className="price-card__table">
        <thead>
          <tr>
            <th scope="col">Formato</th>
            <th scope="col">Preço</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.format}>
              <td>{row.format}</td>
              <td className="price-card__value">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function SchoolPrinting() {
  return (
    <section id="provas" className="section section--light school">
      <div className="container">
        <div className="school__header">
          <Reveal className="school__intro">
            <span className="school__kicker">
              <GraduationCap size={15} aria-hidden="true" />
              {SCHOOL.kicker}
            </span>
            <h2 className="school__title">{SCHOOL.title}</h2>
            <p className="school__text">{SCHOOL.text}</p>
            <a
              className="btn btn--wa btn--lg school__cta"
              href={wa(SCHOOL.message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {SCHOOL.cta}
            </a>
          </Reveal>
          <Reveal delay={0.12} className="school__media">
            <img
              src={SCHOOL.image}
              alt={SCHOOL.alt}
              loading="lazy"
              decoding="async"
              width="640"
              height="480"
            />
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <h3 className="school__prices-heading">
            <Table2 size={18} aria-hidden="true" />
            Tabelas de preços
          </h3>
        </Reveal>

        <div className="school__grid">
          <Reveal className="school__cell">
            <PriceTable title={SCHOOL.normal.title} rows={SCHOOL.normal.rows} />
          </Reveal>
          <Reveal delay={0.08} className="school__cell">
            <PriceTable
              title={SCHOOL.special.title}
              rows={SCHOOL.special.rows}
              condition={SCHOOL.special.condition}
              featured
            />
          </Reveal>
          <Reveal delay={0.16} className="school__cell">
            <PriceTable title={SCHOOL.a3.title} rows={SCHOOL.a3.rows} />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="school__warning">
            <AlertCircle size={20} aria-hidden="true" />
            <div>
              <strong>Atenção às condições comerciais.</strong> {SCHOOL.warning}
            </div>
          </div>
          <div className="school__confirm">
            <a
              className="btn btn--outline"
              href={wa(SCHOOL.confirmMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Confirmar o preço aplicável ao meu volume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
