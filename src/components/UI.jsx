import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { whatsapp } from "../data";

export function Brand({ light = false }) {
  return (
    <span className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-monogram">
        HN<span>✳</span>
      </span>
      <span className="brand-text">
        InDesigner<span>CREATIVE STUDIO & ACADEMIA</span>
      </span>
    </span>
  );
}
export function Button({
  children,
  href,
  variant = "",
  className = "",
  icon = true,
  ...props
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} className={`button ${variant} ${className}`} {...props}>
      {children}
      {icon && <ArrowUpRight size={17} strokeWidth={1.8} />}
    </Tag>
  );
}
export function WhatsAppButton({
  area = "creative",
  message = "Olá! Tenho interesse nos serviços gráficos da HN InDesigner Creative.",
  children,
  variant = "",
  ...props
}) {
  return (
    <Button
      href={whatsapp(area, message)}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      {...props}
    >
      {children}
    </Button>
  );
}
export function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? "light" : ""}`}>
      <span />
      {children}
    </div>
  );
}
export function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}
export function Art({ name, alt, className = "", ...props }) {
  return (
    <img
      className={className}
      src={`/images/${name}.webp`}
      alt={alt}
      loading="lazy"
      width="900"
      height="650"
      {...props}
    />
  );
}
export function FloatingContact() {
  return (
    <div className="floating-contact" aria-label="Contactos rápidos">
      <a
        href={whatsapp(
          "creative",
          "Olá! Tenho interesse nos serviços gráficos da HN InDesigner Creative.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Serviços gráficos"
      >
        <Sparkles size={17} />
        <span>Serviços gráficos</span>
      </a>
      <a
        href={whatsapp(
          "academy",
          "Olá! Gostaria de obter informações sobre as formações da Academia HN.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Academia HN"
      >
        <MessageCircle size={18} />
        <span>Academia HN</span>
      </a>
    </div>
  );
}
