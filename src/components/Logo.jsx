/**
 * Logotipo Kujikula — símbolo branco sobre fundo roxo.
 * SVG escalável: preserva proporções e geometria, sem distorção.
 * O símbolo é composto por um "K" geométrico construído com traços,
 * com ponto de destaque em amarelo, sobre fundo roxo.
 */
export default function Logo({ size = 40, variant = 'dark', withWord = true }) {
  const wordColor = variant === 'light' ? '#FFFFFF' : '#900090'
  const markBg = variant === 'light' ? '#900090' : '#FFFFFF'

  return (
    <span className="kujikula-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Kujikula"
        role="img"
      >
        <rect width="64" height="64" rx="16" fill={markBg} />
        {/* Símbolo: K geométrico branco */}
        <path
          d="M21 15.5 V48.5"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
          transform={variant === 'light' ? '' : 'none'}
        />
        <path
          d="M43 15.5 V48.5"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M21 32 L43 32"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="4.2" fill="#F7C400" />
      </svg>
      {withWord && (
        <span
          style={{
            fontWeight: 800,
            fontSize: size * 0.52,
            letterSpacing: '0.01em',
            lineHeight: 1,
            color: wordColor,
            whiteSpace: 'nowrap',
          }}
        >
          KUJIKULA
        </span>
      )}
    </span>
  )
}
