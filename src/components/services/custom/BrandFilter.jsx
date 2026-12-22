/**
 * BrandFilter – Lọc theo thương hiệu với phân trang
 * - Căn lề trái
 * - Tab "Tất cả" ở đầu
 * - 10 item/trang, phân trang nếu nhiều hơn
 */
import { useState, useId } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const ITEMS_PER_PAGE = 10

export default function BrandFilter({ brands = [], activeId = null, onSelect }) {
  const filterId = useId()
  const [currentPage, setCurrentPage] = useState(1)

  // Tính toán phân trang
  const totalPages = Math.ceil(brands.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const endIdx = startIdx + ITEMS_PER_PAGE
  const paginatedBrands = brands.slice(startIdx, endIdx)

  const handleSelectBrand = (brandId) => {
    onSelect(brandId === activeId ? null : brandId)
  }

  return (
    <div>
      <style>{`
        @keyframes brandFillLeftToRight {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        .brand-fill {
          position: absolute;
          inset: 0;
          background: #D4AF37;
          transform: scaleX(0);
          transform-origin: left center;
          pointer-events: none;
          z-index: 0;
        }

        .brand-fill.is-active {
          animation: brandFillLeftToRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-fill.is-active {
            animation: none;
            transform: scaleX(1);
          }
        }

        .brand-btn {
          position: relative;
          overflow: hidden;
          transition: color 200ms;
        }

        .brand-btn:focus-visible {
          outline: 2px solid #D4AF37;
          outline-offset: 2px;
        }
      `}</style>

      {/* Brand buttons – căn lề trái */}
      <div
        className="flex flex-wrap gap-2 md:gap-3 items-center"
        role="group"
        aria-label="Lọc theo thương hiệu"
      >
        {/* Tab "Tất cả" */}
        <button
          onClick={() => {
            onSelect(null)
            setCurrentPage(1)
          }}
          className="brand-btn relative px-3 md:px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none"
          style={{
            color: activeId === null ? '#101010' : '#E8E8E8',
            border: '1px solid #2A2A2A',
            background: activeId === null ? '#D4AF37' : 'transparent',
          }}
          onMouseEnter={(e) => {
            if (activeId !== null) {
              e.currentTarget.style.borderColor = '#D4AF37'
              e.currentTarget.style.color = '#FFFFFF'
            }
          }}
          onMouseLeave={(e) => {
            if (activeId !== null) {
              e.currentTarget.style.borderColor = '#2A2A2A'
              e.currentTarget.style.color = '#E8E8E8'
            }
          }}
          aria-pressed={activeId === null}
        >
          Tất Cả
        </button>

        {/* Các thương hiệu */}
        {paginatedBrands.map((brand) => {
          const isActive = brand.id === activeId

          return (
            <button
              key={`${filterId}-${brand.id}`}
              onClick={() => {
                handleSelectBrand(brand.id)
                setCurrentPage(1)
              }}
              className="brand-btn relative px-3 md:px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none"
              style={{
                color: isActive ? '#101010' : '#E8E8E8',
                border: '1px solid #2A2A2A',
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = '#D4AF37'
                  e.currentTarget.style.color = '#FFFFFF'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = '#2A2A2A'
                  e.currentTarget.style.color = '#E8E8E8'
                }
              }}
              aria-pressed={isActive}
            >
              {/* Fill animation */}
              <span
                key={isActive ? 'on' : 'off'}
                aria-hidden="true"
                className={`brand-fill ${isActive ? 'is-active' : ''}`}
              />
              <span className="relative z-10">{brand.name}</span>
            </button>
          )
        })}
      </div>

      {/* Pagination – nếu có nhiều hơn 1 trang */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-start gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-1.5 transition-colors"
            style={{
              color: currentPage === 1 ? '#555' : '#E8E8E8',
              border: '1px solid #2A2A2A',
              background: '#1C1C1C',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            }}
            aria-label="Trang trước"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Page info */}
          <span
            className="text-xs font-semibold uppercase tracking-wider px-2 py-1"
            style={{ color: '#E8E8E8' }}
          >
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 transition-colors"
            style={{
              color: currentPage === totalPages ? '#555' : '#E8E8E8',
              border: '1px solid #2A2A2A',
              background: '#1C1C1C',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
            }}
            aria-label="Trang sau"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

