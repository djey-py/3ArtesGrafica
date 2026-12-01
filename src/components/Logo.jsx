import { useId } from 'react'

/**
 * Logótipo MJ INKTECH (placeholder vetorial — substituir pelo logótipo
 * oficial quando disponível, mantendo as proporções originais).
 * variant: 'light' (para fundos escuros) | 'dark' (para fundos claros)
 */
export default function Logo({ variant = 'light', size = 'md' }) {
  const uid = useId().replace(/[:]/g, '')
  const gradId = `mj-grad-${uid}`
  const textColor = variant === 'light' ? '#FFFFFF' : '#0D1526'
  const tagColor = variant === 'light' ? 'rgba(255,255,255,0.72)' : '#5A6B84'

  const dims =
    size === 'lg'
      ? { mark: 52, fs1: 27, fs2: 8.6 }
      : size === 'sm'
        ? { mark: 38, fs1: 20, fs2: 6.8 }
        : { mark: 44, fs1: 23, fs2: 7.6 }

  return (
    <svg
      className="mj-logo"
      role="img"
      aria-label="MJ INKTECH — Soluções em Impressão & Tecnologia"
      width={dims.mark * 5.4}
      height={dims.mark}
      viewBox={`0 0 ${dims.mark * 5.4} ${dims.mark}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2F80ED" />
          <stop offset="1" stopColor="#0C1C3D" />
        </linearGradient>
      </defs>

      {/* Marca: impressora + gotas CMYK */}
      <g transform={`translate(0, ${(dims.mark - dims.mark) / 2})`}>
        <rect
          x="0"
          y="0"
          width={dims.mark}
          height={dims.mark}
          rx={dims.mark * 0.24}
          fill={`url(#${gradId})`}
        />
        <g transform={`translate(${dims.mark * 0.2}, ${dims.mark * 0.155}) scale(${dims.mark / 62})`}>
          {/* papel de entrada */}
          <rect x="13" y="1" width="24" height="9" rx="2" fill="#DCE7F8" />
          {/* corpo da impressora */}
          <rect x="5" y="10" width="40" height="17" rx="4" fill="#FFFFFF" />
          <circle cx="38.5" cy="16.5" r="2" fill="#38BDF8" />
          <rect x="10" y="14.5" width="16" height="2.6" rx="1.3" fill="#B9CCEC" />
          {/* papel de saída */}
          <rect x="12" y="27" width="26" height="15" rx="2" fill="#DCE7F8" />
          {/* gotas CMYK */}
          <circle cx="17.5" cy="34.5" r="2.5" fill="#00AEEF" />
          <circle cx="24" cy="34.5" r="2.5" fill="#E5484D" />
          <circle cx="30.5" cy="34.5" r="2.5" fill="#F9C440" />
          <circle cx="37" cy="34.5" r="2.5" fill="#122A5C" />
        </g>
      </g>

      {/* Wordmark */}
      <text
        x={dims.mark * 1.22}
        y={dims.mark * 0.52}
        fontFamily="'Sora', 'Inter', sans-serif"
        fontWeight="800"
        fontSize={dims.fs1}
        fill={textColor}
        letterSpacing="0.5"
      >
        MJ{' '}
        <tspan fill="#2F80ED">INK</tspan>
        <tspan fill={textColor}>TECH</tspan>
      </text>
      <text
        x={dims.mark * 1.22}
        y={dims.mark * 0.78}
        fontFamily="'Inter', sans-serif"
        fontWeight="600"
        fontSize={dims.fs2}
        fill={tagColor}
        letterSpacing="2.6"
      >
        SOLUÇÕES EM IMPRESSÃO &amp; TECNOLOGIA
      </text>
    </svg>
  )
}
