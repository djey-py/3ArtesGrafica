import { useRef, useState } from "react";
import {
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Laptop,
  TrendingUp,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Eyebrow, Button, Art, Reveal, WhatsAppButton } from "./UI";
import { courses, otherCourses } from "../data";
export default function Academy({ onEnroll }) {
  const swiper = useRef(null);
  const [navigation, setNavigation] = useState({
    previous: false,
    next: false,
  });
  function updateNavigation(s) {
    setNavigation({
      previous: !s.isBeginning && !s.isLocked,
      next: !s.isEnd && !s.isLocked,
    });
  }
  return (
    <>
      <section className="academy-intro section" id="academia">
        <div className="container academy-layout">
          <Reveal className="academy-photo">
            <img
              src="/images/academy.webp"
              alt="Ilustração gerada por IA de estudantes e uma formadora numa sala de informática"
              loading="lazy"
              width="1400"
              height="933"
            />
            <div className="academy-photo-label">
              <GraduationCap size={25} />
              <span>
                O próximo passo
                <br />
                <strong>começa consigo.</strong>
              </span>
            </div>
            <span className="image-note">
              Imagem ilustrativa · gerada por IA
            </span>
          </Reveal>
          <Reveal className="academy-copy">
            <Eyebrow>CONHECIMENTO QUE TRANSFORMA</Eyebrow>
            <div className="academy-wordmark">
              <GraduationCap size={32} /> Academia <b>HN</b>
              <span>IDEIAS QUE GANHAM VIDA.</span>
            </div>
            <h2>
              Aprenda hoje.
              <br />
              <span className="serif">Evolua amanhã.</span>
            </h2>
            <p>
              A Academia HN oferece formações orientadas para o desenvolvimento
              de competências profissionais, tecnológicas e empresariais.
            </p>
            <div className="academy-values">
              <span>
                <BookOpen size={17} /> Conhecimento prático
              </span>
              <span>
                <Laptop size={17} /> Competências profissionais
              </span>
              <span>
                <TrendingUp size={17} /> Crescimento pessoal
              </span>
            </div>
            <Button href="#formacoes" variant="dark">
              Encontre a sua formação
            </Button>
          </Reveal>
        </div>
      </section>
      <section className="courses section" id="formacoes">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>INVISTA NO SEU FUTURO</Eyebrow>
              <h2>
                O seu próximo nível
                <br />
                <span className="serif">começa aqui.</span>
              </h2>
            </div>
            <div className="courses-heading-side">
              <span className="availability">
                <span /> Vagas limitadas — Reserve já a sua!
              </span>
              <div className="slider-controls">
                <button
                  aria-label="Formação anterior"
                  disabled={!navigation.previous}
                  onClick={() => swiper.current?.slidePrev()}
                >
                  <ArrowLeft size={19} />
                </button>
                <button
                  aria-label="Próxima formação"
                  disabled={!navigation.next}
                  onClick={() => swiper.current?.slideNext()}
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </Reveal>
          <Swiper
            onSwiper={(s) => {
              swiper.current = s;
              updateNavigation(s);
            }}
            onSlideChange={updateNavigation}
            onResize={updateNavigation}
            onLock={updateNavigation}
            onUnlock={updateNavigation}
            modules={[A11y, Keyboard, Pagination]}
            keyboard={{ enabled: true, onlyInViewport: true }}
            pagination={{ clickable: true }}
            spaceBetween={22}
            slidesPerView={1.12}
            breakpoints={{
              540: { slidesPerView: 2 },
              900: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
            className="course-swiper"
          >
            {courses.map((course, i) => (
              <SwiperSlide key={course.name}>
                <article className="course-card">
                  <div className="course-image">
                    <Art
                      name={course.image}
                      alt={`Ilustração da formação de ${course.name}`}
                    />
                    <span>0{i + 1}</span>
                  </div>
                  <div className="course-body">
                    <span className="course-category">{course.category}</span>
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <div className="course-price">
                      {course.price}
                      <span> Kz</span>
                    </div>
                    <button
                      className="course-enroll"
                      onClick={() => onEnroll(course.name)}
                    >
                      Inscrever-me <ArrowUpRight size={18} />
                    </button>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="other-courses">
            <div>
              <span className="mini-label">MAIS POSSIBILIDADES</span>
              <h3>Outras áreas de formação</h3>
            </div>
            <div className="other-course-links">
              {otherCourses.map((name) => (
                <WhatsAppButton
                  key={name}
                  area="academy"
                  message={`Olá! Gostaria de consultar a disponibilidade e os preços da formação de ${name}.`}
                  variant="course-pill"
                  aria-label={`Consultar disponibilidade e preços: ${name}`}
                >
                  {name}
                </WhatsAppButton>
              ))}
            </div>
            <WhatsAppButton
              area="academy"
              message="Olá! Gostaria de consultar a disponibilidade e os preços das outras áreas de formação."
              variant="text-button"
            >
              Consultar disponibilidade e preços
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
