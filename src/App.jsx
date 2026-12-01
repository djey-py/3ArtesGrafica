import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Palette,
  GraduationCap,
  Sparkles,
  Check,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Phone,
  Plus,
  MoveUpRight,
} from "lucide-react";
import Header from "./components/Header";
import Services from "./components/Services";
import Academy from "./components/Academy";
import Registration from "./components/Registration";
import Portfolio from "./components/Portfolio";
import {
  Art,
  Brand,
  Button,
  Eyebrow,
  Reveal,
  WhatsAppButton,
  FloatingContact,
} from "./components/UI";
import { cardMessage, whatsapp } from "./data";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <div className="hero-eyebrow">
              <span className="tiny-star">✳</span> CRIATIVIDADE & CONHECIMENTO,
              SEM LIMITES
            </div>
            <h1>
              Ideias que
              <br />
              ganham <span className="serif orange">vida.</span>
              <span className="heading-star">✳</span>
            </h1>
            <h2>
              Conhecimento que
              <br />
              transforma o futuro.
            </h2>
            <p>
              Unimos criatividade, comunicação visual e formação profissional
              para ajudar pessoas e negócios a crescer.
            </p>
            <div className="hero-actions">
              <Button href="#servicos">Conhecer os nossos serviços</Button>
              <Button href="#formacoes" variant="outline">
                Explorar formações
              </Button>
            </div>
            <div className="hero-footnote">
              <div className="little-icons">
                <Palette size={17} />
                <GraduationCap size={18} />
              </div>
              <span>
                Duas especialidades. <b>Infinitas possibilidades.</b>
              </span>
            </div>
          </Reveal>
        </div>
        <div className="hero-visual">
          <div className="visual-topline">
            <span>DA IDEIA À REALIDADE</span>
            <span>HN / LUANDA, AO</span>
          </div>
          <div className="hero-image-wrap">
            <img
              className="hero-main-image"
              src="/images/creative-studio.webp"
              alt="Composição ilustrativa gerada por IA de cartões de visita, papelaria e T-shirt para marcas criativas"
              fetchPriority="high"
              width="1400"
              height="1050"
            />
            <div className="creative-tag">
              <span /> InDesigner Creative <ArrowUpRight size={17} />
            </div>
            <div className="circle-stamp">
              <Sparkles size={22} />
              <span>
                A SUA PRÓXIMA
                <br />
                IDEIA COMEÇA
                <br />
                <b>AQUI.</b>
              </span>
            </div>
            <span className="hero-vertical-label">
              DESIGN · IMPRESSÃO · PERSONALIZAÇÃO
            </span>
          </div>
          <a className="learning-card" href="#academia">
            <img
              src="/images/academy.webp"
              alt="Exemplo ilustrativo de aprendizagem com computadores"
              width="260"
              height="180"
            />
            <span>
              <span className="learning-label">
                <GraduationCap size={14} /> ACADEMIA HN
              </span>
              <strong>O futuro aprende-se.</strong>
              <small>
                Descubra as nossas formações <ArrowUpRight size={13} />
              </small>
            </span>
            <span className="learning-arrow">
              <ArrowUpRight size={20} />
            </span>
          </a>
          <div className="hero-image-note">
            Composições ilustrativas · imagens geradas por IA
          </div>
          <div className="visual-coordinate">
            CAMAMA / LUANDA <span>FEITO PARA DAR VIDA ÀS SUAS IDEIAS.</span>
          </div>
        </div>
      </div>
      <div className="container hero-bottom">
        <a href="#servicos">
          <span className="scroll-circle">
            <ArrowDown size={16} />
          </span>{" "}
          DESCUBRA O UNIVERSO HN
        </a>
        <span>
          CRIAR. APRENDER. <b>EVOLUIR.</b>
        </span>
      </div>
    </section>
  );
}
function Ticker() {
  return (
    <div
      className="ticker"
      aria-label="Design, impressão, personalização, formação e marketing"
    >
      <div>
        {[
          "Design que conecta",
          "Impressão que impressiona",
          "Conhecimento que transforma",
          "Marcas que crescem",
        ].map((text) => (
          <span key={text}>
            {text}
            <span className="ticker-star">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
function Offer() {
  return (
    <section id="oferta" className="offer-section">
      <div className="container">
        <div className="offer">
          <div className="offer-image">
            <img
              src="/images/creative-studio.webp"
              alt="Mockup ilustrativo de cartões de visita com diferentes identidades visuais"
              loading="lazy"
              width="1400"
              height="1050"
            />
            <span className="offer-corner">A SUA MARCA, EM BOAS MÃOS.</span>
            <div className="offer-quantity">
              <b>50</b>
              <span>
                CARTÕES
                <br />
                DE VISITA
              </span>
            </div>
            <span className="image-note">
              Mockup ilustrativo · gerado por IA
            </span>
          </div>
          <Reveal className="offer-copy">
            <div className="offer-eyebrow">
              <Sparkles size={15} /> DESTAQUE CRIATIVO
            </div>
            <h2>
              A primeira impressão
              <br />
              da sua marca começa
              <br />
              <span className="serif">pelo cartão de visita!</span>
            </h2>
            <p>
              Valorize a apresentação do seu negócio com cartões de visita
              laminados personalizados em PVC, desenvolvidos para transmitir
              profissionalismo e identidade.
            </p>
            <div className="offer-price">
              <div>
                <span>50 CARTÕES POR</span>
                <strong>
                  12.000 <small>Kz</small>
                </strong>
              </div>
              <span className="price-detail">
                Personalizados.
                <br />
                Com a sua identidade.
              </span>
            </div>
            <WhatsAppButton message={cardMessage} variant="dark">
              Encomendar os meus cartões
            </WhatsAppButton>
            <span className="offer-small">
              Cartões de visita laminados personalizados em PVC.
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
function Signage() {
  return (
    <section className="section signage">
      <div className="container signage-layout">
        <Reveal className="signage-copy">
          <Eyebrow>IMPOSSÍVEL PASSAR DESPERCEBIDO</Eyebrow>
          <h2>
            Dê mais visibilidade
            <br />
            <span className="serif">à sua marca!</span>
          </h2>
          <p>
            Apresente o seu negócio com soluções de comunicação visual através
            da aplicação de lonas e vinil.
          </p>
          <div className="signage-tags">
            <span>Fachadas comerciais</span>
            <span>Vitrines com vinil</span>
            <span>Lonas publicitárias</span>
            <span>Materiais promocionais</span>
          </div>
          <p className="budget-note">
            Consulte as condições e solicite orçamento.
          </p>
          <WhatsAppButton message="Olá! Gostaria de solicitar um orçamento para aplicação de lona ou vinil.">
            Solicitar aplicação de lona ou vinil
          </WhatsAppButton>
        </Reveal>
        <Reveal className="signage-visual">
          <Art
            name="signage"
            alt="Exemplo ilustrativo de fachada comercial e vitrine com comunicação visual"
          />
          <div>
            <span>O SEU ESPAÇO. A SUA IDENTIDADE.</span>
            <ArrowUpRight size={24} />
          </div>
          <small>Exemplo ilustrativo · não é um trabalho real da empresa</small>
        </Reveal>
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container">
        <Reveal className="about-layout">
          <div>
            <Eyebrow>UM SÓ NOME. MUITAS POSSIBILIDADES.</Eyebrow>
            <h2>
              Criatividade e conhecimento
              <br />
              ao serviço <span className="serif">das suas ideias.</span>
            </h2>
          </div>
          <div className="about-description">
            <span className="about-star">✳</span>
            <p>
              A HN InDesigner Creative reúne soluções de design, comunicação
              visual, marketing e formação profissional, oferecendo serviços
              para pessoas, marcas e empresas que procuram destacar-se e
              desenvolver novas competências.
            </p>
          </div>
        </Reveal>
        <div className="about-areas">
          <a href="#servicos">
            <Palette size={26} />
            <div>
              <h3>InDesigner Creative</h3>
              <p>Serviços gráficos e soluções criativas.</p>
            </div>
            <ArrowUpRight />
          </a>
          <a href="#academia">
            <GraduationCap size={29} />
            <div>
              <h3>Academia HN</h3>
              <p>Formação e desenvolvimento de competências.</p>
            </div>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
const social = (href, label, Icon) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    <Icon size={17} />
    {label}
    <ArrowUpRight size={14} />
  </a>
);
function Contacts() {
  return (
    <section className="section contacts" id="contactos">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>ESTAMOS PERTO DE SI</Eyebrow>
            <h2>
              Vamos dar vida
              <br />
              <span className="serif">à sua próxima ideia?</span>
            </h2>
          </div>
          <p>
            Tem um projeto em mente ou quer aprender algo novo?
            <br />
            Fale com a equipa certa. Estamos à sua espera.
          </p>
        </div>
        <div className="contact-grid">
          <article className="contact-card">
            <div className="contact-title">
              <Palette size={24} />
              <span>SERVIÇOS GRÁFICOS</span>
            </div>
            <h3>HN InDesigner Creative</h3>
            <a
              className="contact-phone"
              href={whatsapp(
                "creative",
                "Olá! Tenho interesse nos serviços gráficos da HN InDesigner Creative.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              931 077 852 <ArrowUpRight size={22} />
            </a>
            {social(
              "mailto:hananeeljoseph10@gmail.com",
              "hananeeljoseph10@gmail.com",
              Mail,
            )}
            {social(
              "https://www.instagram.com/hananeel6602/",
              "@hananeel6602",
              Instagram,
            )}
            {social(
              "https://www.facebook.com/search/top?q=HN%20InDesigner%20Creative",
              "HN InDesigner Creative · pesquisar",
              Facebook,
            )}
            <WhatsAppButton variant="outline">
              Falar com a área criativa
            </WhatsAppButton>
          </article>
          <article className="contact-card academy-contact">
            <div className="contact-title">
              <GraduationCap size={25} />
              <span>FORMAÇÃO PROFISSIONAL</span>
            </div>
            <h3>Academia HN</h3>
            <a
              className="contact-phone"
              href={whatsapp(
                "academy",
                "Olá! Gostaria de obter informações sobre as formações da Academia HN.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              974 709 400 <ArrowUpRight size={22} />
            </a>
            {social(
              "https://www.instagram.com/hn.academia/",
              "@hn.academia",
              Instagram,
            )}
            {social(
              "https://www.facebook.com/search/top?q=Academia%20HN",
              "Academia HN · pesquisar",
              Facebook,
            )}
            <p className="contact-helper">
              O seu próximo passo profissional começa com uma conversa.
            </p>
            <WhatsAppButton
              area="academy"
              message="Olá! Gostaria de obter informações sobre as formações da Academia HN."
              variant="outline"
            >
              Falar com a Academia HN
            </WhatsAppButton>
          </article>
          <article className="location-card">
            <div className="location-art">
              <div className="map-road road-one" />
              <div className="map-road road-two" />
              <div className="map-road road-three" />
              <div className="map-roundabout" />
              <div className="map-pin">
                <MapPin size={24} />
              </div>
              <span>CAMAMA, LUANDA</span>
            </div>
            <div className="location-body">
              <h3>Encontre-nos no Camama</h3>
              <p>
                Rotunda do Camama, sentido Projecto Nova Vida, paragem da
                Farmácia Famosa, Luanda — Angola.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rotunda+do+Camama+Farmacia+Famosa+Luanda+Angola"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pesquisar localização no mapa <ArrowUpRight size={16} />
              </a>
              <small>
                Esquema ilustrativo. Confirme o ponto exato com a equipa.
              </small>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#inicio" aria-label="Voltar ao início">
              <Brand light />
            </a>
            <p>Ideias que ganham vida.</p>
            <span>
              Criatividade para a sua marca.
              <br />
              Conhecimento para o seu futuro.
            </span>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <a href="#servicos">Serviços gráficos</a>
            <a href="#academia">Academia HN</a>
            <a href="#formacoes">Formações</a>
            <a href="#portfolio">Portfólio</a>
          </div>
          <div>
            <h4>VAMOS CONVERSAR</h4>
            <a
              href={whatsapp(
                "creative",
                "Olá! Tenho interesse nos serviços gráficos da HN InDesigner Creative.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Gráfica · 931 077 852 <ArrowUpRight size={13} />
            </a>
            <a
              href={whatsapp(
                "academy",
                "Olá! Gostaria de obter informações sobre as formações da Academia HN.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Academia · 974 709 400 <ArrowUpRight size={13} />
            </a>
            <a href="mailto:hananeeljoseph10@gmail.com">
              hananeeljoseph10@gmail.com
            </a>
            <a href="#contactos">Redes sociais e contactos</a>
          </div>
          <div className="footer-location">
            <h4>VISITE-NOS</h4>
            <p>
              Rotunda do Camama
              <br />
              Sentido Projecto Nova Vida
              <br />
              Paragem da Farmácia Famosa
              <br />
              Luanda — Angola
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} HN InDesigner Creative. Todos os
            direitos reservados.
          </span>
          <span>
            Feito de ideias. Movido por pessoas.{" "}
            <span className="orange">✳</span>
          </span>
          <a href="#inicio">
            Voltar ao topo <MoveUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  const [selectedCourse, setSelectedCourse] = useState({ name: "", key: 0 });
  function enroll(name) {
    setSelectedCourse({ name, key: Date.now() });
    document
      .getElementById("inscricao")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    setTimeout(
      () => document.getElementById("fullName")?.focus({ preventScroll: true }),
      500,
    );
  }
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Ticker />
        <Services />
        <Offer />
        <Signage />
        <Academy onEnroll={enroll} />
        <Registration selectedCourse={selectedCourse} />
        <Portfolio />
        <About />
        <Contacts />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
