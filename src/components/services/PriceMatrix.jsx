/**
 * PriceMatrix – bảng giá dạng ma trận (vị trí kính × gói phim), không phân trang.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function PriceMatrix({ table }) {
  const { title, subtitle, columns = [], rows = [], notes = [], rowHeader = 'Vị trí kính' } = table
  const [hoveredRow, setHoveredRow] = useState(null)

  if (!columns.length || !rows.length) return null

  const minWidth = `${150 + columns.length * 132}px`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
    >
      {(title || subtitle) && (
        <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {title && (
            <h3 className="font-display font-bold text-[#141414] text-base md:text-lg uppercase tracking-wide">
              {title}
            </h3>
          )}
          {subtitle && (
            <span className="text-xs md:text-sm" style={{ color: '#595959' }}>
              {subtitle}
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto" style={{ border: '1px solid #E5E5E5' }}>
        <div style={{ minWidth }}>
          {/* Header */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: `minmax(150px, 1.15fr) repeat(${columns.length}, minmax(120px, 1fr))`,
              background: '#141414',
            }}
          >
            <div
              className="px-3 md:px-4 py-3 flex items-center font-display font-semibold text-xs md:text-sm uppercase tracking-widest text-white"
              style={{ position: 'sticky', left: 0, zIndex: 2, background: '#141414' }}
            >
              {rowHeader}
            </div>
            {columns.map((col, i) => (
              <div key={i} className="px-2 md:px-3 py-3 flex flex-col items-center justify-center text-center">
                <span className="font-display font-bold text-white text-xs md:text-sm leading-tight">
                  {col.title}
                </span>
                {col.subtitle && (
                  <span
                    className="mt-1 font-display font-semibold text-[10px] md:text-xs leading-tight"
                    style={{ color: '#FFFFFF' }}
                  >
                    {col.subtitle}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, ri) => {
            if (row.group) {
              return (
                <div
                  key={`group-${ri}`}
                  className="px-3 md:px-4 py-2 font-display font-bold text-[11px] md:text-xs uppercase tracking-widest"
                  style={{
                    background: '#FFD43B',
                    color: '#141414',
                    borderTop: '1px solid #E0B800',
                  }}
                >
                  {row.group}
                </div>
              )
            }

            const isTotal = row.total
            const rowBg = ri % 2 === 1 ? '#FFEB99' : '#FFF6D6'
            const isHovered = hoveredRow === ri
            const cellBg = isHovered ? '#FFF0B8' : rowBg

            return (
              <div
                key={ri}
                onMouseEnter={() => setHoveredRow(ri)}
                onMouseLeave={() => setHoveredRow(null)}
                className="grid"
                style={{
                  gridTemplateColumns: `minmax(150px, 1.15fr) repeat(${columns.length}, minmax(120px, 1fr))`,
                  background: cellBg,
                  borderTop: '1px solid #E8C84A',
                  transition: 'background 150ms ease',
                }}
              >
                <div
                  className="px-3 md:px-4 py-3 flex items-center font-display font-semibold text-xs md:text-sm leading-snug"
                  style={{
                    color: '#141414',
                    position: 'sticky',
                    left: 0,
                    zIndex: 1,
                    background: cellBg,
                    boxShadow: '1px 0 0 #E8C84A',
                    transition: 'background 150ms ease',
                  }}
                >
                  {row.position}
                </div>

                {row.cells.map((cell, ci) => (
                  <div
                    key={ci}
                    className="px-2 md:px-3 py-2.5 flex flex-col items-center justify-center text-center"
                  >
                    {cell.code && (
                      <span
                        className="text-[10px] md:text-xs leading-snug mb-0.5"
                        style={{ color: '#595959' }}
                      >
                        {cell.code}
                      </span>
                    )}
                    {cell.original && (
                      <span
                        className="text-[10px] md:text-xs leading-snug line-through mb-0.5"
                        style={{ color: '#595959' }}
                      >
                        {cell.original}
                      </span>
                    )}
                    <span
                      className="font-display text-xs md:text-sm whitespace-nowrap"
                      style={{
                        color: isTotal || cell.original ? '#D71920' : '#1A1A1A',
                        fontWeight: isTotal || cell.original ? 700 : 600,
                      }}
                    >
                      {cell.price}
                    </span>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {notes.length > 0 && (
        <ul className="mt-3 space-y-1">
          {notes.map((note, i) => (
            <li key={i} className="text-xs leading-relaxed" style={{ color: '#595959' }}>
              * {note}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}
