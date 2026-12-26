/**
 * PriceTable – displays a simple service price list.
 * All prices default to 'Liên hệ' if not provided.
 */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react'

export default function PriceTable({ prices = [], note, serviceLabel, activeItem = null, pageSize = 10 }) {
  const [page, setPage] = useState(1)
  const signature = prices.map((p) => p.item).join('|')

  useEffect(() => {
    setPage(1)
  }, [signature])

  const totalPages = Math.max(1, Math.ceil(prices.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * pageSize
  const visiblePrices = prices.slice(startIndex, startIndex + pageSize)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="overflow-hidden" style={{ border: '1px solid #E5E5E5' }}>
        {/* Table header */}
        <div
          className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] gap-x-4 px-6 py-3"
          style={{ background: '#141414' }}
        >
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-white">
            Hạng Mục
          </span>
          <span className="hidden sm:block font-display font-semibold text-sm tracking-widest uppercase text-white">
            Mô Tả
          </span>
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-white text-right">
            Giá
          </span>
        </div>

        {/* Rows */}
        {visiblePrices.map((row, i) => {
          const rowIndex = startIndex + i
          const isActive = activeItem !== null && row.item === activeItem
          return (
          <div
            key={rowIndex}
            className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] gap-x-4 gap-y-1 px-6 py-4 items-start transition-colors duration-200"
            style={{
              background: isActive ? '#FFDF85' : rowIndex % 2 === 0 ? '#FFF6D6' : '#FFEB99',
              boxShadow: isActive ? 'inset 4px 0 0 #D71920' : 'none',
              borderTop: '1px solid #E8C84A',
            }}
          >
            <span className="text-sm text-[#1A1A1A]/90 order-1">{row.item}</span>
            <span
              className="text-sm leading-relaxed order-3 sm:order-2 col-span-2 sm:col-span-1"
              style={{ color: '#595959' }}
            >
              {row.description || '—'}
            </span>
            <span
              className="text-sm font-display font-semibold tracking-wide whitespace-nowrap order-2 sm:order-3 text-right"
              style={{ color: row.price === 'Liên hệ' ? '#D71920' : '#1A1A1A' }}
            >
              {row.price ?? 'Liên hệ'}
            </span>
          </div>
          )
        })}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-start gap-2">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="service-btn-outline p-1.5"
            aria-label="Trang trước"
          >
            <ChevronLeft size={16} />
          </button>

          <span
            className="text-xs font-semibold uppercase tracking-wider px-2 py-1"
            style={{ color: '#4A4A4A' }}
          >
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="service-btn-outline p-1.5"
            aria-label="Trang sau"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {note && (
        <p className="mt-3 text-xs italic" style={{ color: '#595959' }}>
          * {note}
        </p>
      )}

      <div className="mt-5">
        <Link to="/lien-he" className="btn-primary inline-flex">
          <Phone size={14} />
          LIÊN HỆ BÁO GIÁ
        </Link>
      </div>
    </motion.div>
  )
}
