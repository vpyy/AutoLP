/**
 * ServiceTabs – horizontal tab strip with keyboard navigation.
 * Active tab has a fill animation running left → right.
 */
import { useRef } from 'react'

function sentenceCaseLabel(label) {
  return label
    .split(' ')
    .map((word, i) => {
      if (i === 0) return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      return word.length > 1 && word === word.toUpperCase() ? word : word.toLowerCase()
    })
    .join(' ')
}

export default function ServiceTabs({ tabs, activeId, onChange }) {
  const tabRefs = useRef([])

  // Keyboard navigation between tabs
  const handleKeyDown = (e, index) => {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else return

    e.preventDefault()
    tabRefs.current[next]?.focus()
    onChange(tabs[next].slug)
  }

  return (
    <div
      className="sticky z-30 top-16 md:top-20 overflow-x-auto"
      style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #E5E5E5', boxShadow: '0 4px 16px rgba(26,26,26,0.05)' }}
    >
      {/* Styles cho hiệu ứng fill */}
      <style>{`
        @keyframes tabFillLeftToRight {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        .tab-fill {
  position: absolute;
  inset: 0;
  background: #D71920; 
  transform: scaleX(0);
  transform-origin: left center;
  pointer-events: none;
  z-index: 0;
}

        .tab-fill.is-active {
          animation: tabFillLeftToRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .tab-hover-bg {
          position: absolute;
          inset: 0;
          background: rgba(215, 25, 32, 0.08);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
          z-index: 0;
        }

        .service-tab-btn:not(.is-active):hover {
          color: #D71920 !important;
        }

        .service-tab-btn:not(.is-active):hover .tab-hover-bg {
          transform: scaleX(1);
        }

        .service-tab-btn::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          background: #D71920;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 2;
        }

        .service-tab-btn:not(.is-active):hover::after {
          transform: scaleX(1);
        }

        @media (prefers-reduced-motion: reduce) {
          .tab-fill.is-active {
            animation: none;
            transform: scaleX(1);
          }
          .tab-hover-bg,
          .service-tab-btn::after {
            transition: none;
          }
        }
      `}</style>

      <div
        role="tablist"
        aria-label="Danh mục dịch vụ"
        className="flex min-w-max md:min-w-0 md:flex-wrap md:justify-center"
      >
        {tabs.map((tab, i) => {
          const isActive = tab.slug === activeId

          return (
            <button
              key={tab.slug}
              id={`tab-${tab.slug}`}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.slug}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.slug)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`service-tab-btn ${isActive ? 'is-active' : ''} relative shrink-0 overflow-hidden px-5 py-4 font-display font-bold text-sm tracking-wider transition-all duration-300 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]`}
              style={{
                color: isActive ? '#fff' : '#000000',
                borderBottom: '2px solid transparent',
                background: 'transparent',
              }}
            >
              <span aria-hidden="true" className="tab-hover-bg" />
              {/* Lớp fill chạy từ trái sang phải.
                  key theo isActive để animation chạy lại mỗi lần tab được chọn */}
              <span
                key={isActive ? 'on' : 'off'}
                aria-hidden="true"
                className={`tab-fill ${isActive ? 'is-active' : ''}`}
              />
              <span className="relative z-10">{sentenceCaseLabel(tab.label)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}