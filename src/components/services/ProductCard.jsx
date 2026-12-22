/**
 * ProductCard – displays a single product/brand within a service tab.
 * Before/After images slide smoothly at the same speed.
 */
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function ProductCard({ product, index = 0 }) {
  const [imageIndex, setImageIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const images = [
    { src: product.imageBefore || product.imageAfter, label: 'Trước' },
    { src: product.imageAfter, label: 'Sau' },
  ].filter(img => img.src)

  // Automatically switch image every 10 seconds
  useEffect(() => {
    if (images.length <= 1) return

    const interval = setInterval(() => {
      setDirection(1)
      setImageIndex(prev => (prev + 1) % images.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [images.length])

  const handleImageChange = (newIndex) => {
    if (newIndex === imageIndex) return

    setDirection(newIndex > imageIndex ? 1 : -1)
    setImageIndex(newIndex)
  }

  const currentImage = images[imageIndex]

  // Both images use exactly the same movement distance and duration
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
    }),
    center: {
      x: '0%',
    },
    exit: (dir) => ({
      x: dir > 0 ? '-100%' : '100%',
    }),
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group overflow-hidden"
      style={{ background: '#FFFFFF', border: '1px solid #E6DECB' }}
    >
      {/* Image Gallery */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <AnimatePresence mode="sync" custom={direction}>
          <motion.img
            key={imageIndex}
            src={currentImage?.src}
            alt={`${product.brand} – ${product.name} ${currentImage?.label || ''}`}
            loading="lazy"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: {
                type: 'tween',
                duration: 0.8,
                ease: 'linear',
              },
            }}
            className="w-full h-full object-cover absolute inset-0"
          />
        </AnimatePresence>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
          }}
        />

        {/* Highlight tag */}
        {product.highlight && (
          <span
            className="absolute top-3 left-3 text-xs font-display font-semibold tracking-wider uppercase px-2.5 py-1 z-10"
            style={{ background: '#D4AF37', color: '#101010' }}
          >
            {product.highlight}
          </span>
        )}

        {/* Before/After Tags */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-3 right-3 flex gap-2 z-10">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => handleImageChange(idx)}
                className="text-xs font-display font-semibold tracking-wider uppercase px-2.5 py-1.5 transition-all duration-300"
                style={{
                  background: idx === imageIndex ? '#D4AF37' : 'rgba(0,0,0,0.6)',
                  color: idx === imageIndex ? '#101010' : '#fff',
                  border: idx === imageIndex
                    ? 'none'
                    : '1px solid rgba(255,255,255,0.3)',
                }}
              >
                {img.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p
          className="text-xs font-display font-semibold tracking-[0.18em] uppercase mb-1"
          style={{ color: '#8C6A1F' }}
        >
          {product.brand}
        </p>

        <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-2 leading-snug group-hover:text-[#8C6A1F] transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed" style={{ color: '#4A463E' }}>
          {product.description}
        </p>
      </div>
    </motion.div>
  )
}