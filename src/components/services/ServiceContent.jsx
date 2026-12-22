/**
 * ServiceContent – renders the full content block for one service tab.
 * Sections: banner, intro, products, price table, gallery images, CTA.
 *
 * Tab 1–3 (phim-cach-nhiet, ppf, wrap): layout cũ + thêm section dải ảnh thương hiệu để lọc bảng giá.
 * Tab 4–8: dispatch sang component riêng trong custom/.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone } from 'lucide-react'
import ProductCard from './ProductCard'
import PriceTable from './PriceTable'
import ServiceVideos from './ServiceVideos'
import SectionTitle from '../common/SectionTitle'
import BrandFilter from './custom/BrandFilter'

// --- Import các component tùy chỉnh cho tab 4–8 ---
import AudioService from './custom/AudioService'
import InteriorService from './custom/InteriorService'
import ExteriorChassisService from './custom/ExteriorChassisService'
import AccessoriesService from './custom/AccessoriesService'
import CareService from './custom/CareService'

/** Tab 4–8 dùng layout riêng */
const CUSTOM_TAB_IDS = ['am-thanh', 'noi-that', 'ngoai-that', 'man-hinh', 'cach-am']

const CUSTOM_COMPONENTS = {
  'am-thanh': AudioService,
  'noi-that': InteriorService,
  'ngoai-that': ExteriorChassisService,
  'man-hinh': AccessoriesService,
  'cach-am': CareService,
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function ServiceContent({ service }) {
  const [activeBrand, setActiveBrand] = useState(null)

  if (!service) return null

  const activeBrandInfo = service.brands?.find((b) => b.id === activeBrand)

  // --- Dispatch cho tab 4–8 ---
  if (CUSTOM_TAB_IDS.includes(service.id)) {
    const CustomComponent = CUSTOM_COMPONENTS[service.id]
    return <CustomComponent service={service} />
  }

  const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6 },
  }

  return (
    <div>
      {/* A. Service Banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>        <img
          src={service.bannerImage}
          alt={`${service.label} – SaiGon AutoArt`}
          className="w-full h-full object-cover absolute inset-0"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.3))' }}
        />
        <div className="relative z-10 container-custom flex items-center" style={{ minHeight: '260px' }}>
          <div className="py-12">
            <p className="font-display font-semibold text-sm tracking-[0.22em] uppercase mb-2" style={{ color: '#D4AF37' }}>
              {service.labelEn}
            </p>
            <h2
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.label}
            </h2>
            <p className="max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom space-y-20 py-16">
        {/* B. Intro + Benefits */}
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionTitle label="Giới Thiệu" title={service.label} />
            <p className="mt-6 leading-relaxed whitespace-pre-line" style={{ color: '#4A463E', lineHeight: 1.8 }}>
              {service.intro}
            </p>
            {service.target && (
              <p className="mt-4 text-sm italic" style={{ color: '#4A463E' }}>
                <span className="font-semibold text-[#1A1A1A]">Phù hợp cho: </span>{service.target}
              </p>
            )}
          </div>
          {service.benefits?.length > 0 && (
            <div
              className="p-6 lg:p-8"
              style={{ background: '#FAF7F0', border: '1px solid #E6DECB' }}
            >
              <p className="font-display font-semibold text-[#1A1A1A] text-sm tracking-widest uppercase mb-5">
                Lợi Ích Nổi Bật
              </p>
              <ul className="space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm" style={{ color: '#4A463E' }}>
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: '#8C6A1F' }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* C. Products */}
        {service.products?.length > 0 && (
          <motion.div {...fadeUp}>
            <SectionTitle label="Sản Phẩm & Thương Hiệu" title="Chúng Tôi" titleAccent="Cung Cấp" className="mb-10" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        )}

        {/* D. Price Table with Brand Filter */}
        {service.prices?.length > 0 && (
          <motion.div {...fadeUp}>
            <SectionTitle label="Bảng Giá" title="Tham Khảo" titleAccent="Dịch Vụ" className="mb-8" />
            
            {/* Brand Filter */}
            {service.brands?.length > 0 && (
              <div className="mb-8 pb-6" style={{ borderBottom: '1px solid #E6DECB' }}>
                <BrandFilter
                  brands={service.brands}
                  activeId={activeBrand}
                  onSelect={setActiveBrand}
                />
              </div>
            )}

            {/* Price Table + ảnh thương hiệu khi đã chọn brand */}
            <div
              className={
                activeBrandInfo
                  ? 'grid grid-cols-1 lg:grid-cols-4 gap-6 items-start'
                  : 'w-full'
              }
            >
              <div
                className={
                  activeBrandInfo
                    ? 'lg:col-span-3 min-w-0 overflow-x-auto'
                    : 'w-full overflow-x-auto'
                }
              >
                <PriceTable
                  prices={service.prices.filter(p => !activeBrand || p.brand === activeBrandInfo?.name)}
                  note={service.priceNote}
                  serviceLabel={service.label}
                />
              </div>

              {activeBrandInfo && (
                <motion.aside
                  key={activeBrandInfo.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="lg:col-span-1 lg:sticky lg:top-36"
                  aria-label={`Ảnh minh họa thương hiệu ${activeBrandInfo.name}`}
                >
                  <div
                    className="overflow-hidden"
                    style={{ border: '1px solid #E6DECB', background: '#FAF7F0' }}
                  >
                    <div className="relative overflow-hidden aspect-[4/3] lg:aspect-[3/4]">
                      <img
                        src={activeBrandInfo.image}
                        alt={activeBrandInfo.imageAlt || activeBrandInfo.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        style={{ display: 'block' }}
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 45%, transparent 100%)',
                        }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p
                          className="font-display font-black text-white text-lg leading-tight uppercase tracking-wide"
                        >
                          {activeBrandInfo.name}
                        </p>
                      </div>
                    </div>
                    {activeBrandInfo.description && (
                      <div className="p-4">
                        <p
                          className="font-display font-semibold text-xs uppercase tracking-widest mb-1"
                          style={{ color: '#8C6A1F' }}
                        >
                          Thương hiệu đã chọn
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: '#4A463E' }}>
                          {activeBrandInfo.description}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.aside>
              )}
            </div>
          </motion.div>
        )}

        {/* D2. Video thực tế */}
        <ServiceVideos />

        {/* E. CTA */}
        <motion.div
          {...fadeUp}
          className="p-8 md:p-12 text-center"
          style={{ background: '#FAF7F0', border: '1px solid #E6DECB' }}
        >
          <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: '#8C6A1F' }}>
            Bạn Cần Tư Vấn?
          </p>
          <h3 className="font-display font-bold text-[#1A1A1A] text-2xl md:text-3xl mb-3">
            Tư Vấn Dịch Vụ <span style={{ color: '#8C6A1F' }}>{service.label}</span>
          </h3>
          <p className="mb-8 max-w-lg mx-auto leading-relaxed" style={{ color: '#4A463E' }}>
            Liên hệ SaiGon AutoArt để được tư vấn giải pháp phù hợp với xe của bạn.
          </p>
          <Link to="/lien-he" className="btn-primary inline-flex">
            <Phone size={15} />
            LIÊN HỆ TƯ VẤN
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
