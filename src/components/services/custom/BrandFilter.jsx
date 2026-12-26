/**
 * BrandFilter – Lọc theo thương hiệu với phân trang
 * - Căn lề trái
 * - Tab "Tất cả" ở đầu (ẩn khi showAll=false)
 * - 10 item/trang, phân trang nếu nhiều hơn
 */
import { useState, useId } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const ITEMS_PER_PAGE = 10

export default function BrandFilter({ brands = [], activeId = null, onSelect, showAll = true }) {
  const filterId = useId()
  const [currentPage, setCurrentPage] = useState(1)

  // Tính toán phân trang
  const totalPages = Math.ceil(brands.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const endIdx = startIdx + ITEMS_PER_PAGE
  const paginatedBrands = brands.slice(startIdx, endIdx)

  const handleSelectBrand = (brandId) => {
    if (brandId === activeId) {
      if (showAll) onSelect(null)
      return
    }
    onSelect(brandId)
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
          background: #D71920;
          transform: scaleX(0);
          transform-origin: left center;
          pointer-events: none;
          z-index: 0;
          transition: background-color 0.3s ease;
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
          border: 1px solid #141414;
          background: transparent;
          color: #4A4A4A;
          transition: color 0.3s ease, border-color 0.3s ease,
            transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .brand-btn:hover {
          color: #D71920;
          border-color: #D71920;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(215, 25, 32, 0.14);
        }

        .brand-btn.is-active {
          color: #FFFFFF;
          background: #D71920;
          border-color: #D71920;
        }

        .brand-btn.is-active:hover {
          color: #FFFFFF;
          background: #b01018;
          box-shadow: 0 8px 20px rgba(215, 25, 32, 0.3);
        }

        .brand-btn.is-active:hover .brand-fill {
          background: #b01018;
        }

        .brand-btn:focus-visible {
          outline: 2px solid #D71920;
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
        {showAll && (
          <button
            onClick={() => {
              onSelect(null)
              setCurrentPage(1)
            }}
            className={`brand-btn relative px-3 md:px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none ${activeId === null ? 'is-active' : ''}`}
            aria-pressed={activeId === null}
          >
            Tất Cả
          </button>
        )}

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
              className={`brand-btn relative px-3 md:px-4 py-2 font-display font-semibold text-xs md:text-sm uppercase tracking-widest outline-none ${isActive ? 'is-active' : ''}`}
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
            className="service-btn-outline p-1.5"
            aria-label="Trang trước"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Page info */}
          <span
            className="text-xs font-semibold uppercase tracking-wider px-2 py-1"
            style={{ color: '#4A4A4A' }}
          >
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="service-btn-outline p-1.5"
            aria-label="Trang sau"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

