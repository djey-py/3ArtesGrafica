import { useState, useEffect } from "react";
import { Menu, X, MapPin, ArrowUpRight } from "lucide-react";
import { Brand, Button } from "./UI";
const links = [
  ["Início", "inicio"],
  ["Serviços Gráficos", "servicos"],
  ["Academia HN", "academia"],
  ["Formações", "formacoes"],
  ["Portfólio", "portfolio"],
  ["Sobre nós", "sobre"],
  ["Contactos", "contactos"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            <MapPin size={12} /> Camama, Luanda · Angola
          </span>
          <span>
            Duas áreas. Uma paixão: fazer acontecer.{" "}
            <a href="#contactos">
              Vamos conversar <ArrowUpRight size={12} />
            </a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container nav-wrap">
          <a
            href="#inicio"
            aria-label="HN InDesigner Creative — Início"
            onClick={() => setOpen(false)}
          >
            <Brand />
          </a>
          <nav
            aria-label="Navegação principal"
            className={open ? "nav is-open" : "nav"}
            id="main-menu"
          >
            {links.map(([name, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {name}
              </a>
            ))}
            <Button
              href="#inscricao"
              className="mobile-enroll"
              onClick={() => setOpen(false)}
            >
              Inscrever-me numa formação
            </Button>
          </nav>
          <Button href="#inscricao" className="header-enroll">
            Inscrever-me numa formação
          </Button>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
