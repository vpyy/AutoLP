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
 * Phân trang: 10 dòng/trang, reset về trang 1 khi bộ lọc thay đổi.
 */
import { useState, useEffect, useId } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import DemoBadge from './DemoBadge'

const ITEMS_PER_PAGE = 10

export default function DataTable({
  columns = [],
  rows = [],
  highlightGroup = null,
  caption,
}) {
  const tableId = useId()
  const [hoveredRow, setHoveredRow] = useState(null)
  const [page, setPage] = useState(1)

  const visibleRows = highlightGroup
    ? rows.filter((r) => r.group === highlightGroup)
    : rows

  // Reset trang khi bộ lọc / nguồn dữ liệu thay đổi
  useEffect(() => {
    setPage(1)
    setHoveredRow(null)
  }, [highlightGroup, rows, columns])

  const totalPages = Math.max(1, Math.ceil(visibleRows.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginatedRows = visibleRows.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )
  const animKey = `${highlightGroup ?? 'all'}-${currentPage}-${visibleRows.length}`

  return (
    <div>
      <style>{`
        @keyframes dataTableFadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .data-table-anim {
          animation: dataTableFadeIn 0.35s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        .data-row-anim {
          animation: dataTableFadeIn 0.35s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        .data-pagination-anim {
          animation: dataTableFadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        .dt-page-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #4A463E;
          background: #FAF7F0;
          border: 1px solid #E6DECB;
          transition: border-color 150ms, color 150ms, background 150ms;
          cursor: pointer;
        }
        .dt-page-btn:hover:not(:disabled) {
          border-color: #D4AF37;
          color: #1A1A1A;
          background: rgba(212,175,55,0.08);
        }
        .dt-page-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .dt-page-btn:focus-visible {
          outline: 2px solid #8C6A1F;
          outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .data-table-anim,
          .data-row-anim,
          .data-pagination-anim {
            animation: none;
          }
        }
      `}</style>

      {/* Demo badge */}
      <div className="mb-3 flex items-center gap-2">
        <DemoBadge variant="data" />
        <span className="text-[11px]" style={{ color: '#4A463E' }}>
          Dữ liệu mẫu – chủ dự án cập nhật giá chính xác trước khi ra mắt.
        </span>
      </div>

      {/* Bảng cuộn ngang trên mobile */}
      <div
        key={animKey}
        className="data-table-anim overflow-x-auto w-full"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <table
          id={tableId}
          className="w-full text-sm border-collapse"
          style={{ minWidth: '480px', background: '#FAF7F0' }}
          aria-label={caption || 'Bảng dữ liệu dịch vụ'}
        >
          {caption && (
            <caption className="sr-only">{caption}</caption>
          )}
          <thead>
            <tr style={{ borderBottom: '2px solid #D4AF37' }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-4 py-3 text-left font-semibold text-[11px] uppercase tracking-wider"
                  style={{
                    color: '#4A463E',
                    width: col.width || 'auto',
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
              const isHighlighted = highlightGroup && row.group === highlightGroup
              return (
                <tr
                  key={`${currentPage}-${i}`}
                  className="data-row-anim"
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: '1px solid #E6DECB',
                    background:
                      isHighlighted
                        ? 'rgba(212,175,55,0.07)'
                        : hoveredRow === i
                        ? 'rgba(26,26,26,0.03)'
                        : 'transparent',
                    transition: 'background 150ms',
                    animationDelay: `${i * 0.03}s`,
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-3 align-top"
                      style={{
                        color: col.key === 'price' ? '#1A1A1A' : '#4A463E',
                        fontWeight: col.key === 'price' ? 600 : 400,
                      }}
                    >
                      {row[col.key] ?? (col.key === 'price' ? 'Liên hệ' : '—')}
                    </td>
                  ))}
                  {/* Nút hỏi giá */}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Link
                      to="/lien-he"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 transition-colors duration-200"
                      style={{
                        color: '#8C6A1F',
                        border: '1px solid rgba(212,175,55,0.4)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#D4AF37'
                        e.currentTarget.style.color = '#101010'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = '#8C6A1F'
                      }}
                      aria-label={`Hỏi giá: ${row[columns[0]?.key] ?? ''}`}
                    >
                      <MessageCircle size={12} />
                      Hỏi giá
                    </Link>
                  </td>
                </tr>
              )
            })}
            {visibleRows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-4 py-6 text-center"
                  style={{ color: '#4A463E' }}
                >
                  Chưa có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      {visibleRows.length > 0 && (
        <div
          key={`pagination-${animKey}`}
          className="data-pagination-anim mt-4 flex items-center justify-center gap-3"
        >
          <button
            type="button"
            className="dt-page-btn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            aria-label="Trang trước"
          >
            ◀ Trước
          </button>
          <span
            className="font-display font-semibold text-xs tracking-wider whitespace-nowrap"
            style={{ color: '#4A463E' }}
          >
            Trang {currentPage}/{totalPages}
          </span>
          <button
            type="button"
            className="dt-page-btn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            aria-label="Trang sau"
          >
            Sau ▶
          </button>
        </div>
      )}
    </div>
  )
}
