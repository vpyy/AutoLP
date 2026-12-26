import { motion } from 'framer-motion'

const COLUMNS = [
  { key: 'product', label: 'Sản phẩm / dịch vụ', width: '39%' },
  { key: 'unit', label: 'ĐVT', width: '9%' },
  { key: 'price', label: 'Đơn giá tham khảo', width: '21%' },
  { key: 'note', label: 'Ghi chú', width: '31%' },
]

export default function AudioPriceTable({ table }) {
  if (!table?.rows?.length) return null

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
        style={{ minWidth: '760px' }}
        aria-label={`Bảng giá ${table.name}`}
      >
        <caption className="sr-only">{`Bảng giá ${table.name} tham khảo`}</caption>
        <thead>
          <tr style={{ background: '#141414' }}>
            {COLUMNS.map((col, i) => (
              <th
                key={col.key}
                scope="col"
                className="px-3 md:px-4 py-3 text-left font-display font-semibold text-xs md:text-sm uppercase tracking-widest text-white"
                style={{
                  width: col.width,
                  position: i === 0 ? 'sticky' : undefined,
                  left: i === 0 ? 0 : undefined,
                  zIndex: i === 0 ? 2 : undefined,
                  background: '#141414',
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => {
            const rowBg = ri % 2 === 1 ? '#FFEB99' : '#FFF6D6'

            return (
              <tr key={row.product} style={{ background: rowBg, borderTop: '1px solid #E8C84A' }}>
                {COLUMNS.map((col, ci) => {
                  const value = row[col.key]
                  const isContact = col.key === 'price' && value === 'Liên hệ'

                  return (
                    <td
                      key={col.key}
                      className="px-3 md:px-4 py-3 align-top leading-snug"
                      style={{
                        color:
                          col.key === 'product'
                            ? '#141414'
                            : isContact
                              ? '#D71920'
                              : col.key === 'price'
                                ? '#141414'
                                : '#4A4A4A',
                        fontWeight: col.key === 'product' || col.key === 'price' ? 600 : 400,
                        position: ci === 0 ? 'sticky' : undefined,
                        left: ci === 0 ? 0 : undefined,
                        zIndex: ci === 0 ? 1 : undefined,
                        background: ci === 0 ? rowBg : undefined,
                        boxShadow: ci === 0 ? '1px 0 0 #E8C84A' : undefined,
                      }}
                    >
                      {value || '—'}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </motion.div>
  )
}
