import { Phone, Facebook } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'
import zaloIcon from '../../data/zalo_icon_image.png'
import ResponsiveImage from '../common/ResponsiveImage'

const CONTACT_BUTTONS = [
  {
    id: 'phone',
    icon: Phone,
    label: 'Gọi Hotline',
    href: `tel:${CONTACT_INFO.hotlineTel}`,
    color: '#141414',
    bgColor: '#FFD43B',
    hoverScale: 1.15,
  },
  {
    id: 'zalo',
    image: zaloIcon,
    label: 'Chat Zalo',
    href: CONTACT_INFO.zaloLink,
    bgColor: '#0084FF',
    hoverScale: 1.15,
    external: true,
    isImage: true,
  },
  {
    id: 'facebook',
    icon: Facebook,
    label: 'Fanpage',
    href: CONTACT_INFO.facebookLink,
    color: '#fff',
    bgColor: '#1877F2',
    hoverScale: 1.15,
    external: true,
  },
]

export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {CONTACT_BUTTONS.map((btn, idx) => {
        const Icon = btn.icon
        const breathDelay = `${idx * 0.4}s`
        return (
          <div
            key={btn.id}
            className="relative w-14 h-14"
            style={{ animation: `slideInUp 0.5s ease-out ${idx * 0.1}s backwards` }}
          >
            <span
              aria-hidden="true"
              className="contact-halo absolute inset-0 rounded-full pointer-events-none"
              style={{ background: btn.bgColor, animationDelay: breathDelay }}
            />
            <a
              href={btn.href}
              target={btn.external ? '_blank' : undefined}
              rel={btn.external ? 'noopener noreferrer' : undefined}
              title={btn.label}
              className="contact-breathe group relative w-14 h-14 flex items-center justify-center rounded-full shadow-lg transition-shadow duration-300 hover:shadow-2xl"
              style={{
                background: btn.bgColor,
                animationDelay: breathDelay,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(${btn.hoverScale})`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              {btn.isImage ? (
                <ResponsiveImage width={24} height={24} src={btn.image} alt={btn.label} className="w-6 h-6 object-contain transition-transform duration-300 group-hover:rotate-12" />
              ) : (
                <Icon size={24} style={{ color: btn.color }} className="transition-transform duration-300 group-hover:rotate-12" />
              )}

              {/* Tooltip on hover */}
              <div className="absolute right-16 bottom-1/2 translate-y-1/2 bg-black px-3 py-1 rounded text-xs font-display font-semibold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'rgba(0,0,0,0.8)' }}>
                {btn.label}
              </div>
            </a>
          </div>
        )
      })}

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes contactBreathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes contactHalo {
          0% { transform: scale(1); opacity: 0.32; }
          70%, 100% { transform: scale(1.45); opacity: 0; }
        }
        .contact-breathe {
          animation: contactBreathe 1.5s ease-in-out infinite;
        }
        .contact-breathe:hover {
          animation: none;
        }
        .contact-halo {
          opacity: 0;
          animation: contactHalo 3s ease-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-breathe,
          .contact-halo {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
