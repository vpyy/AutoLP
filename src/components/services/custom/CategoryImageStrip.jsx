/**
 * CategoryImageStrip – dải ảnh hạng mục dịch vụ.
 *
 * Props:
 *   categories: Array<{ id, name, description?, image, imageAlt }>
 *   activeId: string | null       – hạng mục đang được lọc
 *   onSelect: (id: string) => void
 *   title?: string                – tiêu đề nhóm (H3)
 *
 * Layout: 5 cột desktop, 4 laptop, 3 tablet, 2 mobile.
 * Mỗi card có slider 3 ảnh tự chạy lặp lại + nút mũi tên < > chuyển ảnh thủ công.
 * Tên hạng mục và mô tả LUÔN hiển thị đầy đủ.
 * Hỗ trợ bàn phím (Tab, Enter, Space) và aria đầy đủ.
 */
import { useState, useEffect, useId, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CATEGORY_CARD_IMAGES } from '../../../data/services/galleryImages'
import ResponsiveImage from '../../common/ResponsiveImage'

const slideVariants = {
  enter: { x: '100%' },
  center: { x: '0%' },
  exit: { x: '-100%' },
}

function CategoryCard({ cat, isActive, onToggle }) {
  const images = CATEGORY_CARD_IMAGES[cat.id]?.length
    ? CATEGORY_CARD_IMAGES[cat.id]
    : [cat.image]
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { margin: '300px' })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!inView || paused || images.length <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [images.length, paused, inView])

  const goPrev = () => {
    if (images.length <= 1) return
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const goNext = () => {
    if (images.length <= 1) return
    setIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <div
      ref={cardRef}
      className="cat-card group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="cat-frame relative overflow-hidden"
        style={{
          aspectRatio: '4/5',
          border: isActive ? '2px solid #D71920' : '2px solid #E5E5E5',
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-label={`${cat.name}${cat.description ? ` – ${cat.description}` : ''}`}
          aria-pressed={isActive}
          className="absolute inset-0 w-full h-full cursor-pointer outline-none"
        >
          <div className="cat-media absolute inset-0">
            <AnimatePresence initial={false} mode="sync">
              <ResponsiveImage as={motion.img} defer sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                key={`${cat.id}-${index}`}
                src={images[index]}
                alt={`${cat.imageAlt || cat.name} (${index + 1}/${images.length})`}
                loading="lazy"
                width={300}
                height={375}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: 'tween', duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
                className="w-full h-full object-cover absolute inset-0"
                style={{ display: 'block' }}
              />
            </AnimatePresence>
          </div>
          <span
            className="cat-overlay absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 45%, transparent 100%)',
              opacity: isActive ? 1 : 0.7,
            }}
          />
        </button>

        {/* Nút chuyển ảnh */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Ảnh trước của ${cat.name}`}
              className="cat-arrow absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center rounded-full cursor-pointer"
              style={{
                background: 'rgba(0,0,0,0.55)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Ảnh tiếp theo của ${cat.name}`}
              className="cat-arrow absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center rounded-full cursor-pointer"
              style={{
                background: 'rgba(0,0,0,0.55)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Tên hạng mục + mô tả – LUÔN hiển thị */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isActive}
        className="block w-full text-left pt-2 pb-1 outline-none cursor-pointer"
      >
        <span
          className="cat-name block font-display font-semibold text-base leading-tight"
          style={{ color: isActive ? '#D71920' : '#141414' }}
        >
          {cat.name}
        </span>
        {cat.description && (
          <span
            className="block text-xs mt-0.5 leading-snug"
            style={{ color: '#4A4A4A' }}
          >
            {cat.description}
          </span>
        )}
      </button>
    </div>
  )
}

export default function CategoryImageStrip({
  categories = [],
  activeId = null,
  onSelect,
  title,
}) {
  const stripId = useId()

  return (
    <div>
      {title && (
        <h3
          className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-4 leading-tight tracking-normal"
          style={{ color: '#141414' }}
        >
          {title}
        </h3>
      )}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .cat-card {
            transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          .cat-card:hover {
            transform: translateY(-4px);
          }
          .cat-frame {
            transition: box-shadow 350ms ease, border-color 200ms ease;
          }
          .cat-card:hover .cat-frame {
            box-shadow: 0 0 0 1px #D71920, 0 10px 24px rgba(215, 25, 32, 0.22);
          }
          .cat-media {
            transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          .cat-card:hover .cat-media {
            transform: scale(1.05);
          }
          .cat-arrow {
            transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease;
          }
          .cat-arrow:hover {
            background-color: #D71920 !important;
            border-color: #D71920 !important;
            transform: translateY(-50%) scale(1.08);
          }
          .cat-name {
            transition: color 250ms ease;
          }
          .cat-card:hover .cat-name {
            color: #D71920 !important;
          }
        }
        .cat-card button:focus-visible {
          outline: 2px solid #D71920;
          outline-offset: 2px;
        }
      `}</style>

      <ul
        aria-label={title ? `Hạng mục – ${title}` : 'Hạng mục dịch vụ'}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4"
      >
        {categories.map((cat) => {
          const isActive = cat.id === activeId
          return (
            <li key={`${stripId}-${cat.id}`}>
              <CategoryCard
                cat={cat}
                isActive={isActive}
                onToggle={() => onSelect(isActive ? null : cat.id)}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
