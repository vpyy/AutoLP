/**
 * PriceTable – displays a simple service price list.
 * All prices default to 'Liên hệ' if not provided.
 */
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'

export default function PriceTable({ prices = [], note, serviceLabel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="overflow-hidden" style={{ border: '1px solid #2A2A2A' }}>
        {/* Table header */}
        <div
          className="flex justify-between px-6 py-3"
          style={{ background: '#D4AF37' }}
        >
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-[#101010]">
            Hạng Mục
          </span>
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-[#101010]">
            Báo Giá
          </span>
        </div>

        {/* Rows */}
        {prices.map((row, i) => (
          <div
            key={i}
            className="flex justify-between items-center px-6 py-4 transition-colors duration-200"
            style={{
              background: i % 2 === 0 ? '#101010' : '#1C1C1C',
              borderTop: '1px solid #2A2A2A',
            }}
          >
            <span className="text-sm text-white/90">{row.item}</span>
            <span
              className="text-sm font-display font-semibold tracking-wide shrink-0 ml-6"
              style={{ color: row.price === 'Liên hệ' ? '#D4AF37' : '#fff' }}
            >
              {row.price}
            </span>
          </div>
        ))}
      </div>

      {note && (
        <p className="mt-3 text-xs italic" style={{ color: '#E8E8E8' }}>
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
