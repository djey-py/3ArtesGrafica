import { useState, useEffect } from "react";
import {
  MessageCircle,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
  CreditCard,
} from "lucide-react";
import { Eyebrow, WhatsAppButton } from "./UI";
import { courses, otherCourses, whatsapp } from "../data";
export default function Registration({ selectedCourse }) {
  const [course, setCourse] = useState("");
  const [ready, setReady] = useState(false);
  const [payment, setPayment] = useState(false);
  useEffect(() => {
    if (selectedCourse.name) setCourse(selectedCourse.name);
  }, [selectedCourse]);
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.fullName;
    name.setCustomValidity(
      name.value.trim().length < 3 ? "Indique o seu nome completo." : "",
    );
    const phone = form.elements.phone;
    const digits = phone.value.replace(/\D/g, "");
    phone.setCustomValidity(
      /^(244)?9\d{8}$/.test(digits)
        ? ""
        : "Introduza um telefone angolano válido, com 9 dígitos e prefixo +244 opcional.",
    );
    if (!form.reportValidity()) return;
    const message = `Olá! Gostaria de me inscrever na Academia HN.\nNome: ${name.value.trim()}\nTelefone: ${phone.value.trim()}\nFormação: ${course}\nObservações: ${form.elements.notes.value.trim() || "Sem observações"}`;
    window.open(whatsapp("academy", message), "_blank", "noopener,noreferrer");
    setReady(true);
  }
  return (
    <section className="section registration" id="inscricao">
      <div className="container registration-layout">
        <div className="registration-copy">
          <Eyebrow light>O PRIMEIRO PASSO É SEU</Eyebrow>
          <h2>
            Garanta a sua vaga
            <br />
            na <span className="serif">Academia HN!</span>
          </h2>
          <p>
            Escolha a formação pretendida, deixe os seus dados e entre em
            contacto com a nossa equipa para concluir a inscrição.
          </p>
          <div className="registration-steps">
            <span>
              <b>01</b> Escolha a sua formação
            </span>
            <span>
              <b>02</b> Preencha os seus dados
            </span>
            <span>
              <b>03</b> Conclua a inscrição no WhatsApp
            </span>
          </div>
          <div className="privacy-note">
            <ShieldCheck size={20} />
            <span>
              Os seus dados não são guardados neste website.
              <br />
              São partilhados apenas ao enviar a mensagem no WhatsApp.
            </span>
          </div>
        </div>
        <div className="registration-panel">
          <form onSubmit={submit}>
            <h3>Vamos começar?</h3>
            <p>Preencha os campos abaixo. Estamos aqui para ajudar.</p>
            <label htmlFor="fullName">
              Nome completo <span>*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              placeholder="Como se chama?"
              autoComplete="name"
              required
              minLength={3}
              maxLength={120}
              onInput={(e) => e.target.setCustomValidity("")}
            />
            <label htmlFor="phone">
              Número de telefone <span>*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+244 9XX XXX XXX"
              autoComplete="tel"
              required
              maxLength={22}
              onInput={(e) => e.target.setCustomValidity("")}
            />
            <label htmlFor="course">
              Formação pretendida <span>*</span>
            </label>
            <div className="select-wrap">
              <select
                id="course"
                name="course"
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
              >
                <option value="">Selecione uma formação</option>
                {[...courses.map((c) => c.name), ...otherCourses].map(
                  (name) => (
                    <option key={name}>{name}</option>
                  ),
                )}
              </select>
              <ChevronDown size={16} />
            </div>
            <label htmlFor="notes">
              Observações <small>(opcional)</small>
            </label>
            <textarea
              id="notes"
              name="notes"
              placeholder="Tem alguma questão? Conte-nos."
              rows={3}
              maxLength={1500}
            />
            <button className="button form-submit" type="submit">
              <MessageCircle size={18} /> Enviar inscrição pelo WhatsApp{" "}
              <ArrowUpRight size={18} />
            </button>
            <small className="form-info">
              * Campos obrigatórios. A inscrição é concluída com a nossa equipa.
            </small>
            {ready && (
              <p className="form-success" role="status">
                O WhatsApp foi aberto com os seus dados. Envie a mensagem para
                contactar a Academia. Isto não confirma a inscrição nem o
                pagamento.
              </p>
            )}
          </form>
          <div className="payment-area">
            <button
              className="payment-toggle"
              aria-expanded={payment}
              aria-controls="payment-instructions"
              onClick={() => setPayment(!payment)}
            >
              <CreditCard size={18} /> Solicitar instruções de pagamento{" "}
              <ChevronDown size={17} className={payment ? "rotated" : ""} />
            </button>
            {payment && (
              <div className="payment-instructions" id="payment-instructions">
                <h4>Instruções de pagamento</h4>
                <p>
                  A Academia HN divulga transferência bancária — BAI e pagamento
                  por referência bancária. Solicite os dados atuais diretamente
                  à equipa antes de efetuar qualquer pagamento.
                </p>
                <p>
                  Os dados bancários não são publicados enquanto aguardam
                  validação pela empresa.
                </p>
                <p>
                  Após efetuar o pagamento, contacte a Academia HN pelo WhatsApp
                  para receber orientações sobre a confirmação da inscrição.
                </p>
                <WhatsAppButton
                  area="academy"
                  message="Olá! Gostaria de confirmar os dados e receber as instruções de pagamento da minha formação antes de efetuar o pagamento."
                  variant="text-button"
                >
                  Confirmar dados com a Academia
                </WhatsAppButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
