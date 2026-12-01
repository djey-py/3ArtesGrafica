import { useState, useEffect, useRef } from "react";
import { X, Maximize2, ArrowLeft, ArrowRight } from "lucide-react";
import { portfolio } from "../data";
import { Art, Eyebrow, Reveal } from "./UI";
export default function Portfolio() {
  const [filter, setFilter] = useState("Todos");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const list =
    filter === "Todos"
      ? portfolio
      : portfolio.filter((p) => p.category === filter);
  useEffect(() => {
    if (active !== null) dialog.current?.showModal();
    else if (dialog.current?.open) {
      dialog.current.close();
      opener.current?.focus();
    }
  }, [active]);
  function close() {
    setActive(null);
  }
  function move(n) {
    setActive((i) => (i + n + list.length) % list.length);
  }
  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <Eyebrow>UM MUNDO DE POSSIBILIDADES</Eyebrow>
            <h2>
              Criatividade que
              <br />
              <span className="serif">se vê. E se sente.</span>
            </h2>
          </div>
          <p>
            Explore possibilidades para a sua marca.
            <br />
            Todos os exemplos desta galeria são mockups ilustrativos, não
            trabalhos reais da empresa.
          </p>
        </Reveal>
        <div className="portfolio-filters" aria-label="Filtrar portfólio">
          {["Todos", ...portfolio.map((p) => p.category)].map((category) => (
            <button
              key={category}
              aria-pressed={category === filter}
              className={category === filter ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {list.map((item, i) => (
            <button
              key={item.category}
              className={`portfolio-item portfolio-${item.image}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive(i);
              }}
              aria-label={`Ampliar ${item.category} — exemplo ilustrativo`}
            >
              <div className="portfolio-image">
                <Art
                  name={item.image}
                  alt={`Mockup ilustrativo: ${item.category}`}
                />
                <span className="zoom-icon">
                  <Maximize2 size={20} />
                </span>
              </div>
              <div className="portfolio-caption">
                <div>
                  <h3>{item.name}</h3>
                  <span>{item.category}</span>
                </div>
                <span className="illustrative-label">EXEMPLO ILUSTRATIVO</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Galeria de exemplos ilustrativos"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          className="lightbox-close"
          onClick={close}
          aria-label="Fechar ampliação"
        >
          <X />
        </button>
        {active !== null && list[active] && (
          <div className="lightbox-content">
            <Art
              name={list[active].image}
              alt={`Exemplo ilustrativo: ${list[active].category}`}
            />
            <div>
              <button aria-label="Imagem anterior" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <p>
                {list[active].category}
                <small>
                  Mockup ilustrativo · não é um trabalho real da empresa
                </small>
              </p>
              <button aria-label="Imagem seguinte" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
