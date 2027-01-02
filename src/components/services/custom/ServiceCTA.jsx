/**
 * ServiceCTA – khối CTA "Bạn cần tư vấn?" dùng chung cho tab 4–8.
 * Không sửa ServiceContent.jsx cũ, component này độc lập.
 */
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ServiceCTA({ serviceLabel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="p-8 md:p-12 text-center"
      style={{ background: '#F5F5F5', border: '1px solid #E5E5E5', borderTop: '3px solid #D71920' }}
    >
      <p
        className="font-display text-xs font-semibold tracking-[0.22em] uppercase mb-3"
        style={{ color: '#D71920' }}
      >
        Bạn Cần Tư Vấn Dịch Vụ?
      </p>
      <h3 className="font-display font-bold text-[#1A1A1A] text-2xl md:text-3xl mb-3">
        {serviceLabel
          ? <>Tư Vấn <span style={{ color: '#D71920' }}>{serviceLabel}</span></>
          : 'Liên Hệ Tư Vấn'}
      </h3>
      <p className="mb-8 max-w-lg mx-auto leading-relaxed" style={{ color: '#595959' }}>
        Liên hệ SaiGon Auto Art để được tư vấn giải pháp phù hợp với xe của bạn — không phát sinh chi phí ngoài cam kết.
      </p>
      <Link to="/lien-he" className="btn-primary inline-flex">
        <Phone size={15} />
        LIÊN HỆ TƯ VẤN
      </Link>
    </motion.div>
  )
}
