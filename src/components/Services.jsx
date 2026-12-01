import { useState } from "react";
import {
  ArrowDown,
  Palette,
  Printer,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";
import { Eyebrow, Reveal, Art, WhatsAppButton } from "./UI";
import { services } from "../data";
const groups = [
  "Design e identidade visual",
  "Impressão e personalização",
  "Marketing e serviços digitais",
];
const icons = [Palette, Printer, Megaphone];
export default function Services() {
  const [category, setCategory] = useState(groups[0]);
  return (
    <section className="section services" id="servicos">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <Eyebrow>INDESIGNER CREATIVE</Eyebrow>
            <h2>
              A sua marca merece
              <br />
              <span className="serif">destacar-se!</span>
            </h2>
          </div>
          <p>
            Desenvolvemos soluções criativas e gráficas para fortalecer a
            identidade da sua marca, divulgar o seu negócio e dar vida às suas
            ideias.
          </p>
        </Reveal>
        <div
          className="service-tabs"
          role="tablist"
          aria-label="Categorias de serviços"
        >
          {groups.map((group, i) => {
            const Icon = icons[i];
            return (
              <button
                key={group}
                role="tab"
                id={`tab-${i}`}
                aria-controls="services-panel"
                aria-selected={category === group}
                onClick={() => setCategory(group)}
                className={category === group ? "active" : ""}
              >
                <Icon size={19} />
                {group}
                <ArrowUpRight size={16} />
              </button>
            );
          })}
        </div>
        <div
          className="service-grid"
          id="services-panel"
          role="tabpanel"
          aria-labelledby={`tab-${groups.indexOf(category)}`}
        >
          {services
            .filter((s) => s.category === category)
            .map((service, i) => (
              <Reveal
                key={service.name}
                className="service-card"
                delay={i * 0.025}
              >
                <div className="service-image">
                  <Art
                    name={service.image}
                    alt={`Exemplo ilustrativo: ${service.name}`}
                  />
                  <span>EXEMPLO ILUSTRATIVO</span>
                </div>
                <div className="service-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <WhatsAppButton
                    message={`Olá! Gostaria de solicitar um orçamento para ${service.name}.`}
                    variant="text-button"
                  >
                    Pedir orçamento
                  </WhatsAppButton>
                </div>
              </Reveal>
            ))}
        </div>
        <div className="section-bottom-note">
          <span>De uma boa ideia a uma marca inesquecível.</span>
          <a href="#oferta">
            Descubra a oferta em destaque <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
