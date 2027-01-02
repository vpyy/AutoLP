import ResponsiveImage from '../common/ResponsiveImage'

/**
 * ServiceImageMarquee – dải 6 ảnh trượt ngang lặp vô hạn cho tab 1–3.
 * Hiển thị 4 ảnh trên 1 hàng ở desktop (2 ở tablet, ~1.5 ở mobile).
 * Style thẻ ảnh bám theo ShowcaseBlock ở trang Home.
 */
export default function ServiceImageMarquee({ images = [], label = 'Hình ảnh thi công thực tế' }) {
  if (!images.length) return null

  return (
    <div className="svc-strip mb-8" aria-label={label}>
      <style>{`
        .svc-strip {
          position: relative;
          overflow: hidden;
          container-type: inline-size;
          padding: 4px 0 6px;
        }
        @keyframes svcStripSlide {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .svc-strip-track {
          display: flex;
          width: max-content;
          animation: svcStripSlide 32s linear infinite;
          will-change: transform;
        }
        .svc-strip:hover .svc-strip-track,
        .svc-strip:focus-within .svc-strip-track {
          animation-play-state: paused;
        }
        .svc-strip-group {
          display: flex;
          gap: 1rem;
          padding-right: 1rem;
          flex-shrink: 0;
        }
        .svc-strip-item {
          position: relative;
          flex-shrink: 0;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          width: 300px;
          width: calc(68cqw - 12px);
          border: 1px solid #E5E5E5;
          background: #F5F5F5;
          display: block;
          transition: border-color 300ms ease, box-shadow 300ms ease;
        }
        .svc-strip-item:hover {
          border-color: #D71920;
          box-shadow: 0 8px 20px rgba(215, 25, 32, 0.22);
        }
        @media (min-width: 640px) {
          .svc-strip-item { width: calc(50cqw - 8px); }
        }
        @media (min-width: 1024px) {
          .svc-strip-item { width: calc(25cqw - 12px); }
        }
        .svc-strip-item img {
          transition: transform 700ms ease;
        }
        .svc-strip-item:hover img {
          transform: scale(1.05);
        }
        @media (prefers-reduced-motion: reduce) {
          .svc-strip-track { animation: none; flex-wrap: nowrap; }
          .svc-strip-item { transition: none; }
          .svc-strip-item img { transition: none; }
        }
      `}</style>

      {/* Fade 2 mép */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 md:w-14"
        style={{ background: 'linear-gradient(to right, #FFFFFF, transparent)' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 md:w-14"
        style={{ background: 'linear-gradient(to left, #FFFFFF, transparent)' }}
      />

      <div className="svc-strip-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="svc-strip-group" aria-hidden={copy === 1}>
            {images.map((item, i) => (
              <div key={`${item.src}-${i}`} className="svc-strip-item group">
                <ResponsiveImage defer sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 68vw"
                  src={item.src}
                  alt={item.alt || item.label}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ display: 'block' }}
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.12) 55%, transparent)',
                  }}
                >
                  <span className="font-display font-semibold text-white text-xs sm:text-sm tracking-wide">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
