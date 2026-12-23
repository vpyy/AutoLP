/**
 * Reusable section heading block.
 * Props: label (small eyebrow), title (main heading), titleAccent (red span),
 *        subtitle (optional paragraph), center (bool), dark (bool – white label)
 */
export default function SectionTitle({ label, title, titleAccent, subtitle, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {label && (
        <p
          className="font-display font-semibold tracking-[0.22em] uppercase text-sm mb-3"
          style={{ color: '#D71920' }}
        >
          {label}
        </p>
      )}
      <h2
        className="font-display font-bold text-[#1A1A1A] leading-[1.05]"
        style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
      >
        {title}
        {titleAccent && (
          <>
            {' '}
            <span style={{ color: '#D71920' }}>{titleAccent}</span>
          </>
        )}
      </h2>
      <span
        className={`block w-12 h-0.5 mt-4 ${center ? 'mx-auto' : ''}`}
        style={{ backgroundColor: '#D71920' }}
      />
      {subtitle && (
        <p className="mt-5 text-brand-muted leading-relaxed max-w-2xl" style={{ color: '#595959' }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
