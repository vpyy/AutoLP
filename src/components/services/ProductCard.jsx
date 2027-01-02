/**
 * ProductCard – displays a single product/brand within a service tab.
 * Supports multiple images with prev/next arrows and auto-advance.
 */
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ResponsiveImage from '../common/ResponsiveImage'

export default function ProductCard({ product, index = 0 }) {
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { margin: '300px' })
  const [imageIndex, setImageIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const images = (product.images?.length
    ? product.images
    : [product.imageBefore, product.imageAfter, product.image]
  ).filter(Boolean)

  useEffect(() => {
    setImageIndex(0)
    setDirection(1)
  }, [product.id])

  // Automatically switch image every 10 seconds
  useEffect(() => {
    if (!inView || images.length <= 1) return

    const interval = setInterval(() => {
      setDirection(1)
      setImageIndex(prev => (prev + 1) % images.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [images.length, product.id, inView])

  const handleImageChange = (newIndex) => {
    if (newIndex === imageIndex) return

    setDirection(newIndex > imageIndex ? 1 : -1)
    setImageIndex(newIndex)
  }

  const goPrev = () => {
    if (images.length <= 1) return
    setDirection(-1)
    setImageIndex(prev => (prev - 1 + images.length) % images.length)
  }

  const goNext = () => {
    if (images.length <= 1) return
    setDirection(1)
    setImageIndex(prev => (prev + 1) % images.length)
  }

  const currentImage = images[imageIndex]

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
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="product-card group overflow-hidden"
      style={{ background: '#FFFFFF', border: '1px solid #141414' }}
    >
      <style>{`
        .product-card {
          transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease;
        }
        .product-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 0 0 1px #D71920, 0 10px 24px rgba(215, 25, 32, 0.22);
        }
        .product-card-media {
          transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .product-card:hover .product-card-media {
          transform: scale(1.05);
        }
        .product-arrow {
          transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease;
        }
        .product-arrow:hover {
          background-color: #D71920 !important;
          border-color: #D71920 !important;
          transform: translateY(-50%) scale(1.08);
        }
        @media (prefers-reduced-motion: reduce) {
          .product-card,
          .product-card-media,
          .product-arrow {
            transition: none;
          }
          .product-card:hover {
            transform: none !important;
          }
          .product-card:hover .product-card-media {
            transform: none;
          }
        }
      `}</style>

      {/* Image Gallery */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <div className="product-card-media absolute inset-0">
          <AnimatePresence mode="sync" custom={direction}>
            <ResponsiveImage as={motion.img} defer
              key={`${product.id}-${imageIndex}`}
              src={currentImage}
              alt={`${product.brand} – ${product.name}`}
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
        </div>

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
            style={{ background: '#D71920', color: '#fff' }}
          >
            {product.highlight}
          </span>
        )}

        {/* Prev / Next arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Ảnh trước – ${product.name}`}
              className="product-arrow absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer"
              style={{
                background: 'rgba(0,0,0,0.55)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Ảnh tiếp theo – ${product.name}`}
              className="product-arrow absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer"
              style={{
                background: 'rgba(0,0,0,0.55)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p
          className="text-xs font-display font-semibold tracking-[0.18em] uppercase mb-1"
          style={{ color: '#D71920' }}
        >
          {product.brand}
        </p>

        <h3 className="font-display font-bold text-[#141414] text-lg mb-2 leading-snug group-hover:text-[#D71920] transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
          {product.description}
        </p>
      </div>
    </motion.div>
  )
}
