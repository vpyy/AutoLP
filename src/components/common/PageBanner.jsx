import logoSGAA from '../../data/sgaa_logo.png'

/**
 * Full-width page banner used at the top of Services, Gallery, Contact pages.
 * Props: title, titleAccent, subtitle, image (URL), label (eyebrow)
 */
export default function PageBanner({ title, titleAccent, subtitle, label, image }) {
  // Generate descriptive alt text based on page context
  const altText = titleAccent 
    ? `${title} ${titleAccent} - SaiGon Auto Art banner`
    : `${title} - SaiGon Auto Art banner`

  return (
    <div className="relative overflow-hidden" style={{ minHeight: '270px' }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={altText}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.4))' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom flex items-center justify-between" style={{ minHeight: '270px' }}>
        <div className="max-w-2xl pt-28 pb-12">
          {label && (
            <p
              className="font-display font-semibold tracking-[0.22em] uppercase text-xs mb-2"
              style={{ color: '#F0C612' }}
            >
              {label}
            </p>
          )}
          <h1
            className="font-display font-bold text-white leading-[1.05] mb-3"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)', letterSpacing: '-0.01em' }}
          >
            {title}
            {titleAccent && (
              <span style={{ color: '#F0C612' }}> {titleAccent}</span>
            )}
          </h1>
          {subtitle && (
            <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-lg">{subtitle}</p>
          )}
        </div>

        {/* Logo on the right */}
        <div className="hidden lg:flex items-center justify-center pr-4 pt-20">
          <img
            src={logoSGAA}
            alt="Logo SaiGon Auto Art - King Wrap Đà Nẵng"
            className="h-16 w-auto object-contain"
            loading="eager"
          />
        </div>
      </div>
    </div>
  )
}
