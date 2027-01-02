/**
 * ServiceContent – renders the full content block for one service tab.
 * Sections: banner, intro, products, price table, gallery images, CTA.
 *
 * Tab phim-cach-nhiet, ppf, wrap: layout cũ + thêm section dải ảnh thương hiệu để lọc bảng giá.
 * Các tab còn lại: dispatch sang component riêng trong custom/.
 */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone } from 'lucide-react'
import ProductCard from './ProductCard'
import PriceTable from './PriceTable'
import PriceMatrix from './PriceMatrix'
import ServiceVideos from './ServiceVideos'
import SectionTitle from '../common/SectionTitle'
import ResponsiveImage from '../common/ResponsiveImage'
import BrandFilter from './custom/BrandFilter'
import ServiceImageMarquee from './ServiceImageMarquee'
import { SERVICE_TAB_GALLERY } from '../../data/services/galleryImages'

// --- Import các component tùy chỉnh cho tab 4–10 ---
import AudioService from './custom/AudioService'
import InteriorService from './custom/InteriorService'
import SoundproofingService from './custom/SoundproofingService'
import ExteriorService from './custom/ExteriorService'
import ChassisService from './custom/ChassisService'
import AccessoriesService from './custom/AccessoriesService'
import CareService from './custom/CareService'

/** Các tab dùng layout riêng */
const CUSTOM_TAB_IDS = [
  'am-thanh',
  'noi-that',
  'cach-am-chong-on',
  'ngoai-that',
  'khung-gam',
  'man-hinh',
  'cach-am',
]

const CUSTOM_COMPONENTS = {
  'am-thanh': AudioService,
  'noi-that': InteriorService,
  'cach-am-chong-on': SoundproofingService,
  'ngoai-that': ExteriorService,
  'khung-gam': ChassisService,
  'man-hinh': AccessoriesService,
  'cach-am': CareService,
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function ServiceContent({
  service,
  brandFromUrl = null,
  onBrandChange = null,
}) {
  const hasPriceTables = (service?.priceTables?.length || 0) > 0
  const defaultBrandId = hasPriceTables ? service?.brands?.[0]?.id ?? null : null
  const [activeBrand, setActiveBrand] = useState(brandFromUrl || defaultBrandId)

  useEffect(() => {
    setActiveBrand(brandFromUrl || defaultBrandId)
  }, [service?.id, defaultBrandId, brandFromUrl])

  if (!service) return null

  const brandContent = brandFromUrl ? service.brandLanding?.[brandFromUrl] : null

  const effectiveBrandId = hasPriceTables
    ? (service.brands?.some((b) => b.id === activeBrand) ? activeBrand : defaultBrandId)
    : activeBrand
  const activeBrandInfo = service.brands?.find((b) => b.id === effectiveBrandId)
  const visiblePriceTables = (service.priceTables || []).filter(
    (table) => !activeBrandInfo || table.brands?.includes(activeBrandInfo.name)
  )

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
      <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
        <ResponsiveImage
          src={service.bannerImage}
          sizes="100vw"
          fetchpriority="high"
          alt={`${service.label} – SaiGon Auto Art`}
          className="w-full h-full object-cover absolute inset-0"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.3))' }}
        />
        <div className="relative z-10 container-custom flex items-center" style={{ minHeight: '260px' }}>
          <div className="py-12">
            <p className="font-display font-semibold text-sm tracking-[0.22em] uppercase mb-2" style={{ color: '#F0C612' }}>
              {service.labelEn}
            </p>
            <h1
              className="font-display font-black text-white leading-[1.0] mb-3"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              {service.seo?.h1 || service.label}
            </h1>
            <p className="max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom space-y-20 py-16">
        {/* B. Nội dung riêng cho landing thương hiệu (vd: /dich-vu/phim-cach-nhiet/<brand>) */}
        {brandContent?.intro?.length > 0 && (
          <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <SectionTitle label="Thương Hiệu" title={brandContent.heading || service.label} />
              <div className="mt-5 space-y-4 text-sm" style={{ color: '#4A4A4A', lineHeight: 1.8 }}>
                {brandContent.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            {brandContent.highlights?.length > 0 && (
              <div
                className="p-6 lg:p-8"
                style={{ background: '#F5F5F5', border: '1px solid #141414' }}
              >
                <p className="font-display font-bold text-[#141414] text-xl mb-5 leading-tight tracking-normal">
                  Vì Sao Chọn {brandContent.heading || service.label}
                </p>
                <ul className="space-y-3">
                  {brandContent.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm" style={{ color: '#4A4A4A' }}>
                      <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: '#D71920' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}

        {/* C. Products */}
        {service.products?.length > 0 && (
          <motion.div {...fadeUp}>
            <SectionTitle label="Sản Phẩm & Thương Hiệu" title="Chúng Tôi" titleAccent="Cung Cấp" className="mb-10" />
            <div
              className={
                service.products.length >= 4
                  ? 'grid sm:grid-cols-2 xl:grid-cols-4 gap-6'
                  : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6'
              }
            >
              {service.products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        )}

        {/* D. Price Table with Brand Filter */}
        {(service.prices?.length > 0 || service.priceTables?.length > 0) && (
          <motion.div {...fadeUp}>
            <SectionTitle label="Bảng Giá" title="Tham Khảo" titleAccent="Dịch Vụ" className="mb-8" />

            {/* Dải 6 ảnh trượt ngang – hiển thị 4 ảnh/hàng */}
            <ServiceImageMarquee
              images={SERVICE_TAB_GALLERY[service.id] || []}
              label={`Hình ảnh ${service.label} tham khảo`}
            />

            {/* Brand Filter */}
            {service.brands?.length > 0 && (
              <div className="mb-8 pb-6" style={{ borderBottom: '1px solid #141414' }}>
                <BrandFilter
                  brands={service.brands}
                  activeId={effectiveBrandId}
                  onSelect={(id) => {
                    if (onBrandChange && service.brandLanding) {
                      if (id) onBrandChange(id)
                    } else {
                      setActiveBrand(id)
                    }
                  }}
                  showAll={!hasPriceTables}
                />
              </div>
            )}

            {hasPriceTables ? (
              <div>
                <div className="space-y-10">
                  {visiblePriceTables.map((table) => (
                    <PriceMatrix key={table.id} table={table} />
                  ))}
                </div>

                {service.priceNote && (
                  <p className="mt-3 text-xs italic" style={{ color: '#595959' }}>
                    * {service.priceNote}
                  </p>
                )}

                <div className="mt-5">
                  <Link to="/lien-he" className="btn-primary inline-flex">
                    <Phone size={14} />
                    LIÊN HỆ BÁO GIÁ
                  </Link>
                </div>
              </div>
            ) : (
              /* Price Table + ảnh thương hiệu khi đã chọn brand */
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
                      style={{ border: '1px solid #141414', background: '#F5F5F5' }}
                    >
                      <div className="relative overflow-hidden aspect-[4/3] lg:aspect-[3/4]">
                        <ResponsiveImage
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
                              'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.15) 45%, transparent 100%)',
                          }}
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="font-display font-black text-white text-lg leading-tight uppercase tracking-wide">
                            {activeBrandInfo.name}
                          </p>
                        </div>
                      </div>
                      {activeBrandInfo.description && (
                        <div className="p-4">
                          <p
                            className="font-display font-semibold text-xs uppercase tracking-widest mb-1"
                            style={{ color: '#D71920' }}
                          >
                            Thương hiệu đã chọn
                          </p>
                          <p className="text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
                            {activeBrandInfo.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.aside>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Intro + Benefits – đặt sau bảng giá */}
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionTitle label="Giới Thiệu" title={service.label} />
            <p className="mt-6 leading-relaxed whitespace-pre-line" style={{ color: '#4A4A4A', lineHeight: 1.8 }}>
              {service.intro}
            </p>
            {service.target && (
              <p className="mt-4 text-sm italic" style={{ color: '#4A4A4A' }}>
                <span className="font-semibold text-[#141414]">Phù hợp cho: </span>{service.target}
              </p>
            )}
          </div>
          {service.benefits?.length > 0 && (
            <div
              className="p-6 lg:p-8"
              style={{ background: '#F5F5F5', border: '1px solid #141414' }}
            >
              <p className="font-display font-bold text-[#141414] text-xl mb-5 leading-tight tracking-normal">
                Lợi Ích Nổi Bật
              </p>
              <ul className="space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm" style={{ color: '#4A4A4A' }}>
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: '#D71920' }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* D2. Video thực tế */}
        <ServiceVideos serviceId={service.id} />

        {/* E. CTA */}
        <motion.div
          {...fadeUp}
          className="p-8 md:p-12 text-center"
          style={{ background: '#F5F5F5', border: '1px solid #141414' }}
        >
          <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: '#D71920' }}>
            Bạn Cần Tư Vấn?
          </p>
          <h3 className="font-display font-bold text-[#141414] text-2xl md:text-3xl mb-3">
            Tư Vấn Dịch Vụ <span style={{ color: '#D71920' }}>{service.label}</span>
          </h3>
          <p className="mb-8 max-w-lg mx-auto leading-relaxed" style={{ color: '#4A4A4A' }}>
            Liên hệ SaiGon Auto Art để được tư vấn giải pháp phù hợp với xe của bạn.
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
