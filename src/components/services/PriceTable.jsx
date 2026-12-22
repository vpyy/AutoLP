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
      <div className="overflow-hidden" style={{ border: '1px solid #E6DECB' }}>
        {/* Table header */}
        <div
          className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] gap-x-4 px-6 py-3"
          style={{ background: '#D4AF37' }}
        >
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-[#101010]">
            Hạng Mục
          </span>
          <span className="hidden sm:block font-display font-semibold text-sm tracking-widest uppercase text-[#101010]">
            Mô Tả
          </span>
          <span className="font-display font-semibold text-sm tracking-widest uppercase text-[#101010] text-right">
            Giá
          </span>
        </div>

        {/* Rows */}
        {prices.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] gap-x-4 gap-y-1 px-6 py-4 items-start transition-colors duration-200"
            style={{
              background: i % 2 === 0 ? '#FFFFFF' : '#FAF7F0',
              borderTop: '1px solid #E6DECB',
            }}
          >
            <span className="text-sm text-[#1A1A1A]/90 order-1">{row.item}</span>
            <span
              className="text-sm leading-relaxed order-3 sm:order-2 col-span-2 sm:col-span-1"
              style={{ color: '#4A463E' }}
            >
              {row.description || '—'}
            </span>
            <span
              className="text-sm font-display font-semibold tracking-wide whitespace-nowrap order-2 sm:order-3 text-right"
              style={{ color: row.price === 'Liên hệ' ? '#8C6A1F' : '#1A1A1A' }}
            >
              {row.price ?? 'Liên hệ'}
            </span>
          </div>
        ))}
      </div>

      {note && (
        <p className="mt-3 text-xs italic" style={{ color: '#4A463E' }}>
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
