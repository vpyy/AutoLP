/**
 * CategoryImageStrip – dải ảnh hạng mục dịch vụ.
 *
 * Props:
 *   categories: Array<{ id, name, description?, image, imageAlt }>
 *   activeId: string | null       – hạng mục đang được lọc
 *   onSelect: (id: string) => void
 *   title?: string                – tiêu đề nhóm (H3)
 *
 * Layout: 5 cột desktop, 4 laptop, 3 tablet, 2 mobile.
 * Hover: zoom nhẹ + overlay + viền đỏ (tắt khi prefers-reduced-motion).
 * Tên hạng mục LUÔN hiển thị (không phụ thuộc hover).
 * Hỗ trợ bàn phím (Tab, Enter, Space) và aria đầy đủ.
 */
import { useId } from 'react'
import DemoBadge from './DemoBadge'

export default function CategoryImageStrip({
  categories = [],
  activeId = null,
  onSelect,
  title,
}) {
  const stripId = useId()

  return (
    <div>
      {title && (
        <h3
          className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-4 leading-tight tracking-normal"
          style={{ color: '#141414' }}
        >
          {title}
        </h3>
      )}

      {/* "Tất cả" button khi đang lọc */}
      {activeId && (
        <div className="mb-4">
          <button
            onClick={() => onSelect(null)}
            className="service-btn-outline text-xs font-semibold uppercase tracking-wider px-3 py-1.5"
          >
            ← Tất cả
          </button>
        </div>
      )}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .cat-card {
            transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          .cat-card:hover {
            transform: translateY(-4px);
          }
          .cat-frame {
            transition: box-shadow 350ms ease, border-color 200ms ease;
          }
          .cat-card:hover .cat-frame {
            box-shadow: 0 10px 24px rgba(215, 25, 32, 0.22);
          }
          .cat-name {
            transition: color 250ms ease;
          }
          .cat-card:hover .cat-name {
            color: #D71920 !important;
          }
          .cat-img-inner {
            transition: transform 350ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }
          .cat-card:hover .cat-img-inner,
          .cat-card:focus-visible .cat-img-inner {
            transform: scale(1.06);
          }
          .cat-overlay {
            transition: opacity 350ms ease;
          }
          .cat-card:hover .cat-overlay,
          .cat-card:focus-visible .cat-overlay {
            opacity: 1 !important;
          }
          .cat-border {
            transition: opacity 350ms ease;
          }
          .cat-card:hover .cat-border,
          .cat-card:focus-visible .cat-border {
            opacity: 1 !important;
          }
        }
        .cat-card:focus-visible {
          outline: 2px solid #D71920;
          outline-offset: 2px;
        }
      `}</style>

      <ul
        role="listbox"
        aria-label={title ? `Hạng mục – ${title}` : 'Hạng mục dịch vụ'}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4"
      >
        {categories.map((cat) => {
          const isActive = cat.id === activeId
          return (
            <li
              key={`${stripId}-${cat.id}`}
              role="option"
              aria-selected={isActive}
            >
              <button
                type="button"
                onClick={() => onSelect(isActive ? null : cat.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(isActive ? null : cat.id)
                  }
                }}
                aria-label={`${cat.name}${cat.description ? ` – ${cat.description}` : ''}`}
                className="cat-card w-full text-left group outline-none"
                style={{ cursor: 'pointer' }}
              >
                {/* Ảnh với tỉ lệ 4:5 */}
                <div
                  className="cat-frame relative overflow-hidden"
                  style={{
                    aspectRatio: '4/5',
                    border: isActive
                      ? '2px solid #D71920'
                      : '2px solid transparent',
                  }}
                >
                  {/* Ảnh */}
                  <div className="cat-img-inner absolute inset-0 w-full h-full">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt || cat.name}
                      loading="lazy"
                      width={300}
                      height={375}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                    />
                  </div>

                  {/* Overlay tối khi hover */}
                  <div
                    className="cat-overlay absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)',
                      opacity: isActive ? 1 : 0.5,
                    }}
                  />

                  {/* Viền đỏ hover */}
                  <div
                    className="cat-border absolute inset-0 pointer-events-none"
                    style={{
                      border: '1.5px solid #D71920',
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  {/* Demo badge góc trên trái */}
                  <div className="absolute top-1.5 left-1.5 z-10">
                    <DemoBadge variant="image" />
                  </div>
                </div>

                {/* Tên hạng mục – LUÔN hiển thị */}
                <div className="pt-2 pb-1">
                  <p
                    className="cat-name font-display font-semibold text-sm leading-tight"
                    style={{ color: isActive ? '#D71920' : '#141414' }}
                  >
                    {cat.name}
                  </p>
                  {cat.description && (
                    <p
                      className="text-[11px] mt-0.5 leading-snug"
                      style={{ color: '#4A4A4A' }}
                    >
                      {cat.description}
                    </p>
                  )}
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
