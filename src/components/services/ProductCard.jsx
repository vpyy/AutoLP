/**
 * ProductCard – displays a single product/brand within a service tab.
 */
import { motion } from 'framer-motion'

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group overflow-hidden"
      style={{ background: '#101010', border: '1px solid #2A2A2A' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={`${product.brand} – ${product.name}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
        {product.highlight && (
          <span
            className="absolute top-3 left-3 text-xs font-display font-semibold tracking-wider uppercase px-2.5 py-1"
            style={{ background: '#D71920', color: '#fff' }}
          >
            {product.highlight}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs font-display font-semibold tracking-[0.18em] uppercase mb-1" style={{ color: '#D71920' }}>
          {product.brand}
        </p>
        <h3 className="font-display font-bold text-white text-lg mb-2 leading-snug group-hover:text-[#D71920] transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#A3A3A3' }}>
          {product.description}
        </p>
      </div>
    </motion.div>
  )
}
