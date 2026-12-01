import { Palette, BadgeCheck, Wand2, HeartHandshake } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { ABOUT } from '../data/content.js'

const VALUE_ICONS = {
  palette: Palette,
  badge: BadgeCheck,
  wand: Wand2,
  handshake: HeartHandshake,
}

export default function About() {
  return (
    <section id="sobre" className="section section--light about">
      <div className="container">
        <SectionHeader kicker={ABOUT.kicker} title={ABOUT.title} tone="light" align="left" />

        <div className="about__inner">
          <div className="about__content">
            {ABOUT.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="about__paragraph">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.16}>
              <div className="about__audiences">
                {ABOUT.audiences.map((audience) => (
                  <span key={audience} className="about__audience-chip">
                    {audience}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="about__media">
            <img
              src={ABOUT.image}
              alt={ABOUT.imageAlt}
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </Reveal>
        </div>

        <div className="about__values">
          {ABOUT.values.map((value, i) => {
            const Icon = VALUE_ICONS[value.icon] || BadgeCheck
            return (
              <Reveal key={value.title} delay={i * 0.08} className="about__value">
                <span className="about__value-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className="about__value-title">{value.title}</h3>
                <p className="about__value-text">{value.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
