import { Fragment } from 'react'
import { motion } from 'framer-motion'

const pricePattern = /^[\d.,]+ đ$/

export default function ServicePriceTable({
  columns = [],
  rows = [],
  caption,
  minWidth = '760px',
  highlightGroup = null,
  highlightMatch = null,
}) {
  if (!columns.length || !rows.length) return null

  const showGroupHeaders =
    new Set(rows.map((row) => row.groupTitle).filter(Boolean)).size > 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="overflow-x-auto"
      style={{ border: '1px solid #E5E5E5', WebkitOverflowScrolling: 'touch' }}
    >
      <table
        className="w-full text-sm border-collapse"
        style={{ minWidth }}
        aria-label={caption}
      >
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr style={{ background: '#141414' }}>
            {columns.map((col, i) => (
              <th
                key={col.key}
                scope="col"
                className="px-3 md:px-4 py-3 font-display font-semibold text-xs md:text-sm uppercase tracking-widest text-white align-top"
                style={{
                  width: col.width,
                  textAlign: i === 0 ? 'left' : col.align || 'left',
                  position: i === 0 ? 'sticky' : undefined,
                  left: i === 0 ? 0 : undefined,
                  zIndex: i === 0 ? 2 : undefined,
                  background: '#141414',
                }}
              >
                <span className="block leading-tight">{col.label}</span>
                {col.subtitle && (
                  <span
                    className="block mt-0.5 text-[10px] md:text-xs font-medium normal-case tracking-normal"
                    style={{ color: 'rgba(255,255,255,0.85)' }}
                  >
                    {col.subtitle}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => {
            const prevGroup = ri > 0 ? rows[ri - 1].groupTitle : null
            const showGroup =
              showGroupHeaders && row.groupTitle && row.groupTitle !== prevGroup
            const rowBg = ri % 2 === 1 ? '#FFEB99' : '#FFF6D6'
            const groupHighlight = highlightGroup && row.groupKey === highlightGroup
            const rowHighlight = highlightMatch && row.match === highlightMatch

            return (
              <Fragment key={ri}>
                {showGroup && (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-3 md:px-4 py-2 font-display font-bold text-[11px] md:text-xs uppercase tracking-widest"
                      style={{
                        background: groupHighlight ? '#141414' : '#FFD43B',
                        color: groupHighlight ? '#FFD43B' : '#141414',
                        borderTop: '1px solid #E0B800',
                        borderLeft: groupHighlight ? '3px solid #D71920' : undefined,
                      }}
                    >
                      {row.groupTitle}
                    </td>
                  </tr>
                )}
                <tr style={{ background: rowBg, borderTop: '1px solid #E8C84A' }}>
                  {columns.map((col, ci) => {
                    const raw = row[col.key]
                    const isObj = raw && typeof raw === 'object'
                    const display = isObj ? raw.price : raw
                    const original = isObj ? raw.original : null
                    const text =
                      display === undefined || display === null || display === ''
                        ? col.key === 'note'
                          ? ''
                          : '—'
                        : display
                    const isContact = text === 'Liên hệ'
                    const isPrice = isObj || pricePattern.test(text) || isContact
                    const isFirst = ci === 0

                    return (
                      <td
                        key={col.key}
                        className="px-3 md:px-4 py-3 align-top leading-snug"
                        style={{
                          textAlign: isFirst ? 'left' : col.align || 'left',
                          position: isFirst ? 'sticky' : undefined,
                          left: isFirst ? 0 : undefined,
                          zIndex: isFirst ? 1 : undefined,
                          background: isFirst ? rowBg : undefined,
                          boxShadow: isFirst
                            ? rowHighlight
                              ? 'inset 3px 0 0 #D71920, 1px 0 0 #E8C84A'
                              : '1px 0 0 #E8C84A'
                            : undefined,
                        }}
                      >
                        {original && (
                          <span
                            className="block text-[11px] leading-snug line-through"
                            style={{ color: '#595959', fontWeight: 400 }}
                          >
                            {original}
                          </span>
                        )}
                        <span
                          className="block"
                          style={{
                            color:
                              isContact || original
                                ? '#D71920'
                                : rowHighlight || isPrice || isFirst
                                  ? '#141414'
                                  : '#4A4A4A',
                            fontWeight: original || isContact ? 700 : isPrice || isFirst ? 600 : 400,
                          }}
                        >
                          {text}
                        </span>
                        {isFirst && row.note && (
                          <span
                            className="block text-[11px] mt-0.5 leading-snug"
                            style={{ color: '#595959', fontWeight: 400 }}
                          >
                            {row.note}
                          </span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </motion.div>
  )
}
