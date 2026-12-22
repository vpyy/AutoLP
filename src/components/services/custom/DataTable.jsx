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
 */
import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import DemoBadge from './DemoBadge'

export default function DataTable({
  columns = [],
  rows = [],
  highlightGroup = null,
  caption,
}) {
  const tableId = useId()
  const [hoveredRow, setHoveredRow] = useState(null)

  const visibleRows = highlightGroup
    ? rows.filter((r) => r.group === highlightGroup)
    : rows

  return (
    <div>
      {/* Demo badge */}
      <div className="mb-3 flex items-center gap-2">
        <DemoBadge variant="data" />
        <span className="text-[11px]" style={{ color: '#E8E8E8' }}>
          Dữ liệu mẫu – chủ dự án cập nhật giá chính xác trước khi ra mắt.
        </span>
      </div>

      {/* Bảng cuộn ngang trên mobile */}
      <div className="overflow-x-auto w-full" style={{ WebkitOverflowScrolling: 'touch' }}>
        <table
          id={tableId}
          className="w-full text-sm border-collapse"
          style={{ minWidth: '480px', background: '#1C1C1C' }}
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
                    color: '#E8E8E8',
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
            {visibleRows.map((row, i) => {
              const isHighlighted = highlightGroup && row.group === highlightGroup
              return (
                <tr
                  key={i}
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: '1px solid #2A2A2A',
                    background:
                      isHighlighted
                        ? 'rgba(212,175,55,0.07)'
                        : hoveredRow === i
                        ? 'rgba(255,255,255,0.03)'
                        : 'transparent',
                    transition: 'background 150ms',
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-3 align-top"
                      style={{
                        color: col.key === 'price' ? '#FFFFFF' : '#E8E8E8',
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
                        color: '#D4AF37',
                        border: '1px solid rgba(212,175,55,0.4)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#D4AF37'
                        e.currentTarget.style.color = '#101010'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = '#D4AF37'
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
                  style={{ color: '#E8E8E8' }}
                >
                  Chưa có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
