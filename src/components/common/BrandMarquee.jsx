import ResponsiveImage from './ResponsiveImage'

const logoModules = import.meta.glob('../../assets/images/logoslide/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
})

const LOGOS = Object.entries(logoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/\.[^.]+$/, '')
    return { src, alt: name }
  })

export default function BrandMarquee() {
  return (
    <section
      aria-label="Các thương hiệu đối tác và sản phẩm"
      className="relative w-full overflow-hidden py-2"
      style={{ background: '#F5F5F5', borderBottom: '1px solid #E5E5E5' }}
    >
      <style>{`
        @keyframes brandMarqueeLeftToRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .brand-marquee-track {
          display: flex;
          width: max-content;
          animation: brandMarqueeLeftToRight 24s linear infinite;
          will-change: transform;
        }
        .brand-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 md:w-20"
        style={{ background: 'linear-gradient(to right, #F5F5F5, transparent)' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 md:w-20"
        style={{ background: 'linear-gradient(to left, #F5F5F5, transparent)' }}
      />

      <div className="brand-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-3 pr-3 md:gap-4 md:pr-4" aria-hidden={copy === 1}>
            {LOGOS.map((logo) => (
              <div
                key={`${copy}-${logo.alt}`}
                className="flex h-9 w-24 shrink-0 items-center justify-center rounded bg-white px-2.5 py-1 md:h-11 md:w-28"
                style={{ border: '1px solid #E5E5E5' }}
              >
                <ResponsiveImage defer
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="h-auto w-auto max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
