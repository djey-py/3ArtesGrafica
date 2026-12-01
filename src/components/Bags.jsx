import { Check, MessageCircle, ShoppingBag, Info } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { BAGS, wa } from '../data/content.js'

export default function Bags() {
  return (
    <section id="sacos" className="section section--dark bags">
      <div className="container bags__inner">
        <div className="bags__content">
          <Reveal>
            <span className="bags__kicker">
              <ShoppingBag size={15} aria-hidden="true" />
              {BAGS.kicker}
            </span>
            <h2 className="bags__title">{BAGS.title}</h2>
            <p className="bags__subtitle">{BAGS.subtitle}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="bags__benefits">
              {BAGS.benefits.map((benefit) => (
                <li key={benefit}>
                  <Check size={16} aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="bags__cta-row">
              <a
                className="btn btn--wa btn--lg"
                href={wa(BAGS.message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={19} aria-hidden="true" />
                {BAGS.cta}
              </a>
              <p className="bags__support">
                <strong>{BAGS.strongCta}</strong> {BAGS.support}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="bags__visual">
          <Reveal delay={0.08} className="bags__media bags__media--main">
            <img
              src={BAGS.images[0].src}
              alt={BAGS.images[0].alt}
              loading="lazy"
              decoding="async"
              width="700"
              height="520"
            />
          </Reveal>
          <Reveal delay={0.2} className="bags__media bags__media--secondary">
            <img
              src={BAGS.images[1].src}
              alt={BAGS.images[1].alt}
              loading="lazy"
              decoding="async"
              width="520"
              height="520"
            />
          </Reveal>
          <Reveal delay={0.26}>
            <p className="bags__note">
              <Info size={14} aria-hidden="true" />
              {BAGS.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
