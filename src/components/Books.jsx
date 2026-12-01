import { Check, BookOpen, MessageCircle, BadgeDollarSign } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { BOOKS, wa } from '../data/content.js'

export default function Books() {
  return (
    <section id="livros" className="section section--dark books">
      <div className="container books__inner">
        <div className="books__content">
          <Reveal>
            <span className="books__kicker">
              <BookOpen size={15} aria-hidden="true" />
              {BOOKS.kicker}
            </span>
            <h2 className="books__title">{BOOKS.title}</h2>
            <p className="books__text">{BOOKS.text}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="books__list">
              {BOOKS.items.map((item) => (
                <li key={item}>
                  <Check size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="books__pricing">
              <BadgeDollarSign size={18} aria-hidden="true" />
              {BOOKS.pricingNote}
            </p>
            <a
              className="btn btn--wa btn--lg books__cta"
              href={wa(BOOKS.message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {BOOKS.cta}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="books__media">
          <img
            src={BOOKS.image}
            alt={BOOKS.imageAlt}
            loading="lazy"
            decoding="async"
            width="760"
            height="570"
          />
        </Reveal>
      </div>
    </section>
  )
}
