/**
 * CareService – Tab Detailing (id: cach-am, label: Detailing)
 * Bố cục:
 *   1. Banner
 *   2. Quy trình chung Detailing 8 bước (bên trái text tĩnh, bên phải chọn ảnh)
 *   3. Các hạng mục Detailing làm riêng (4 mục/hàng, click mục -> cuộn tới bảng giá và tô sáng dòng)
 *   4. Bảng giá tham khảo gộp chung (dòng đầu: Gói Detailing Chi Tiết 8 Bước)
 *   5. Giới thiệu & lợi ích -> Video -> CTA
 */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'
import PriceTable from '../PriceTable'
import ServiceCTA from './ServiceCTA'
import ServiceVideos from '../ServiceVideos'
import SectionTitle from '../../common/SectionTitle'
import ResponsiveImage from '../../common/ResponsiveImage'
import {
  CARE_BANNER,
  CARE_STEPS,
  CARE_INDIVIDUAL_SERVICES,
  CARE_PRICE_ROWS,
  CARE_PACKAGE_PRICE_ITEM,
} from '../../../data/services/care'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function CareService({ service }) {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const currentStep = CARE_STEPS[activeStep] || CARE_STEPS[0]

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % CARE_STEPS.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [activeStep])

  const goStep = (dir) => {
    setActiveStep((prev) => (prev + dir + CARE_STEPS.length) % CARE_STEPS.length)
  }

  const handleSelectCategory = (category) => {
    setSelectedCategory(category)
    setTimeout(() => {
      document.getElementById('care-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  return (
    <div>
      {/* A. Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <ResponsiveImage
          src={CARE_BANNER.image}
          sizes="100vw"
          fetchpriority="high"
          alt={CARE_BANNER.imageAlt}
          className="w-full h-full object-cover absolute inset-0"
          loading="eager"
          width={1200}
          height={480}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.3))' }}
        />
        <div className="relative z-10 container-custom flex items-center" style={{ minHeight: '260px' }}>
          <div className="py-12">
            <p
              className="font-display font-semibold text-sm tracking-[0.22em] uppercase mb-2"
              style={{ color: '#F0C612' }}
            >
              {service.labelEn}
            </p>
            <h1
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.seo?.h1 || service.label}
            </h1>
            <p
              className="max-w-xl leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}
            >
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom space-y-16 py-14">
        {/* 1. QUY TRÌNH CHUNG DETAILING 8 BƯỚC */}
        <motion.section {...fadeUp} aria-label="Quy trình chung Detailing 8 bước">
          <SectionTitle
            label="Quy Trình Chuẩn"
            title="Quy Trình Detailing"
            titleAccent="8 Bước"
            subtitle="Quy trình chăm sóc và làm mới xe toàn diện từ nội thất, khoang máy đến bề mặt sơn và gầm xe."
            className="mb-8"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Bên trái: text tĩnh 8 bước */}
            <ol className="lg:col-span-7 m-0 p-0 list-none" style={{ borderTop: '1px solid #E5E5E5' }}>
              {CARE_STEPS.map((step) => (
                <li
                  key={step.id}
                  className="flex items-baseline gap-4 py-3.5 md:py-4"
                  style={{ borderBottom: '1px solid #E5E5E5' }}
                >
                  <span
                    className="shrink-0 font-display font-black text-base md:text-lg w-7"
                    style={{ color: '#D71920' }}
                  >
                    {step.number}
                  </span>
                  <p className="text-sm md:text-base leading-relaxed m-0" style={{ color: '#4A4A4A' }}>
                    <strong className="font-display font-bold text-[#141414] mr-2">
                      {step.title}
                    </strong>
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Bên phải: phần ảnh chọn */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="overflow-hidden" style={{ border: '1px solid #141414', background: '#FFFFFF' }}>
                <div className="relative overflow-hidden aspect-[4/3]" style={{ background: '#141414' }}>
                  {CARE_STEPS.map((step, i) => (
                    <ResponsiveImage
                      key={step.id}
                      src={step.image}
                      defer
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      alt={step.imageAlt}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
                      style={{ opacity: i === activeStep ? 1 : 0 }}
                    />
                  ))}
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 font-display font-bold text-xs uppercase tracking-widest text-white"
                    style={{ background: '#D71920' }}
                  >
                    Bước {currentStep.step}/8
                  </span>
                  <div
                    className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-2"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)' }}
                  >
                    <p className="font-display font-bold text-white text-base md:text-lg leading-tight m-0">
                      {currentStep.title}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => goStep(-1)}
                        className="w-7 h-7 flex items-center justify-center text-white border border-white/40 hover:bg-white/20 transition-colors cursor-pointer"
                        aria-label="Xem ảnh bước trước"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => goStep(1)}
                        className="w-7 h-7 flex items-center justify-center text-white border border-white/40 hover:bg-white/20 transition-colors cursor-pointer"
                        aria-label="Xem ảnh bước tiếp theo"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectCategory(CARE_PACKAGE_PRICE_ITEM)}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                style={{ background: '#D71920' }}
              >
                Xem giá gói Detailing 8 bước
                <ArrowDown size={14} />
              </button>
            </div>
          </div>
        </motion.section>

        {/* 2. CÁC HẠNG MỤC LÀM RIÊNG – 4 ẢNH 1 HÀNG */}
        <motion.section {...fadeUp} aria-label="Các hạng mục Detailing làm riêng theo nhu cầu">
          <SectionTitle
            label="Theo Nhu Cầu"
            title="Các Hạng Mục"
            titleAccent="Làm Riêng"
            subtitle="Bấm vào từng hạng mục để xem dòng giá tương ứng trong bảng giá tham khảo bên dưới."
            className="mb-8"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {CARE_INDIVIDUAL_SERVICES.map((item, idx) => {
              const isSelected = selectedCategory === item.category
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectCategory(item.category)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleSelectCategory(item.category)
                    }
                  }}
                  aria-label={`Xem giá hạng mục ${item.category}`}
                  className="group flex flex-col overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_0_0_1px_#D71920,0_10px_24px_rgba(215,25,32,0.22)]"
                  style={{
                    background: '#F5F5F5',
                    border: isSelected ? '2px solid #D71920' : '1px solid #141414',
                  }}
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    {item.image ? (
                      <ResponsiveImage
                        src={item.image}
                        defer
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        alt={item.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center gap-1"
                        style={{ background: '#ECECEC', color: '#8A8A8A' }}
                        role="img"
                        aria-label={`${item.category} – ảnh đang cập nhật`}
                      >
                        <span className="font-display font-bold text-[11px] tracking-widest uppercase">
                          Ảnh đang cập nhật
                        </span>
                        <span className="text-[11px]">#{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-3.5 md:p-4">
                    <h3 className="font-display font-bold text-[#141414] text-base md:text-lg leading-snug mb-1.5 transition-colors duration-300 group-hover:text-[#D71920]">
                      {item.category}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* 3. BẢNG GIÁ THAM KHẢO DỊCH VỤ – GỘP 1 BẢNG */}
        <motion.section
          {...fadeUp}
          id="care-table"
          aria-label="Bảng giá tham khảo dịch vụ Detailing"
          style={{ scrollMarginTop: '110px' }}
        >
          <SectionTitle label="Bảng Giá" title="Tham Khảo" titleAccent="Dịch Vụ" className="mb-8" />
          <PriceTable
            prices={CARE_PRICE_ROWS}
            note={service.priceNote}
            serviceLabel={service.label}
            activeItem={selectedCategory}
          />
        </motion.section>

        {/* 4. Giới thiệu + Lợi ích – đặt sau bảng giá */}
        <motion.section {...fadeUp} aria-label="Giới thiệu và lợi ích nổi bật">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionTitle label="Giới Thiệu" title={service.label} className="mb-6" />
              <p className="leading-relaxed whitespace-pre-line" style={{ color: '#4A4A4A', lineHeight: 1.8 }}>
                {service.intro}
              </p>
              {service.target && (
                <p className="mt-4 text-sm italic" style={{ color: '#4A4A4A' }}>
                  <span className="font-semibold text-[#141414]">Phù hợp cho: </span>
                  {service.target}
                </p>
              )}
            </div>
            {service.benefits?.length > 0 && (
              <div className="p-6 lg:p-8" style={{ background: '#F5F5F5', border: '1px solid #141414' }}>
                <p className="font-display font-bold text-[#141414] text-xl mb-5 leading-tight tracking-normal">
                  Lợi Ích Nổi Bật
                </p>
                <ul className="space-y-3">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#4A4A4A' }}>
                      <span className="shrink-0 mt-0.5" style={{ color: '#D71920', fontWeight: 'bold' }}>
                        ✓
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.section>

        {/* 5. Video thực tế */}
        <ServiceVideos serviceId={service.id} />

        {/* 6. CTA */}
        <ServiceCTA serviceLabel={service.label} />
      </div>
    </div>
  )
}
