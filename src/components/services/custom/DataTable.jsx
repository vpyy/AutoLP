/**
 * DataTable – bảng dữ liệu tổng quát, cột cấu hình được.
 *
 * Props:
 *   columns: Array<{ key, label, width? }>   – định nghĩa cột
 *   rows: Array<Record<string, ReactNode>>   – dữ liệu hàng
 *   highlightGroup?: string | null           – lọc theo cột 'group'
 *   caption?: string                         – accessiblity caption
 *
 * Responsive: desktop → bảng thực; mobile → overflow-x-auto (không tràn trang).
 * Phân trang: 10 dòng/trang + fade animation
 */
import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import DemoBadge from './DemoBadge'

const ITEMS_PER_PAGE = 10

export default function DataTable({
  columns = [],
  rows = [],
  highlightGroup = null,
  caption,
  hideDemoNotice = false,
  minWidth = '480px',
}) {
  const tableId = useId()
  const [hoveredRow, setHoveredRow] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const visibleRows = highlightGroup
    ? rows.filter((r) => r.group === highlightGroup)
    : rows

  // Phân trang
  const totalPages = Math.ceil(visibleRows.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedRows = visibleRows.slice(startIndex, endIndex)

  // Reset về trang 1 khi lọc thay đổi
  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  // Reset page khi highlightGroup thay đổi
  if (highlightGroup !== null && currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1)
  }

  return (
    <div>
      {!hideDemoNotice && (
        <div className="mb-3 flex items-center gap-2">
          <DemoBadge variant="data" />
          <span className="text-[11px]" style={{ color: '#4A4A4A' }}>
            Dữ liệu mẫu – chủ dự án cập nhật giá chính xác trước khi ra mắt.
          </span>
        </div>
      )}

      {/* Bảng cuộn ngang trên mobile. `relative` giữ span sr-only (absolute) bên trong khung cuộn,
          tránh nó thoát ra theo toạ độ bảng rộng và làm lệch layout viewport trên mobile. */}
      <motion.div
        className="relative overflow-x-auto w-full"
        style={{ WebkitOverflowScrolling: 'touch' }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <table
          id={tableId}
          className="w-full text-sm border-collapse"
          style={{ minWidth, background: '#FFF6D6' }}
          aria-label={caption || 'Bảng dữ liệu dịch vụ'}
        >
          {caption && (
            <caption className="sr-only">{caption}</caption>
          )}
          <thead>
            <tr style={{ background: '#141414', borderBottom: '2px solid #141414' }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-4 py-3 text-left font-semibold text-[11px] uppercase tracking-wider"
                  style={{
                    color: '#FFFFFF',
                    width: col.width || 'auto',
                    textAlign: col.align || 'left',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {col.label}
                </th>
              ))}
              {/* Cột nút hỏi giá */}
              <th scope="col" className="px-4 py-3 w-28 text-right">
                <span className="sr-only">Hành động</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, i) => {
              const rowBg = (startIndex + i) % 2 === 1 ? '#FFEB99' : '#FFF6D6'
              return (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: '1px solid #E8C84A',
                    background: hoveredRow === i ? '#FFF0B8' : rowBg,
                    transition: 'background 150ms',
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-3 align-top"
                      style={{
                        color:
                          col.key === 'price'
                            ? row[col.key] === 'Liên hệ'
                              ? '#D71920'
                              : '#141414'
                            : '#4A4A4A',
                        fontWeight: col.key === 'price' ? 600 : 400,
                        textAlign: col.align || 'left',
                        whiteSpace: col.key === 'price' ? 'nowrap' : undefined,
                      }}
                    >
                      {row[col.key] ?? (col.key === 'price' ? 'Liên hệ' : '—')}
                    </td>
                  ))}
                  {/* Nút hỏi giá */}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Link
                      to="/lien-he"
                      className="service-btn-red inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5"
                      aria-label={`Hỏi giá: ${row.product ?? row[columns[0]?.key] ?? ''}`}
                    >
                      <MessageCircle size={12} />
                      Hỏi giá
                    </Link>
                  </td>
                </motion.tr>
              )
            })}
            {paginatedRows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-4 py-6 text-center"
                  style={{ color: '#4A4A4A' }}
                >
                  Chưa có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>

      {/* Phân trang */}
      {totalPages > 1 && (
        <motion.div
          className="mt-6 flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="service-btn-outline inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider"
            aria-label="Trang trước"
          >
            <ChevronLeft size={16} />
            Trước
          </button>

          <span className="text-xs font-semibold tracking-wide" style={{ color: '#4A4A4A' }}>
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="service-btn-outline inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider"
            aria-label="Trang sau"
          >
            Sau
            <ChevronRight size={16} />
          </button>
        </motion.div>
      )}
    </div>
  )
}
