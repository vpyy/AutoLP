/**
 * ServiceTabs – horizontal tab strip with keyboard navigation.
 * Active tab has a fill animation running left → right.
 */
import { useRef } from 'react'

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
      style={{ background: '#FFFFFF', borderBottom: '1px solid #E6DECB' }}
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
  background: #D4AF37; 
  transform: scaleX(0);
  transform-origin: left center;
  pointer-events: none;
  z-index: 0;
}

        .tab-fill.is-active {
          animation: tabFillLeftToRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .tab-fill.is-active {
            animation: none;
            transform: scaleX(1);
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
              className="relative shrink-0 overflow-hidden px-5 py-4 font-display font-semibold text-xs tracking-widest uppercase transition-colors duration-300 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              style={{
                color: isActive ? '#101010' : '#4A463E',
                borderBottom: '2px solid transparent',
                background: 'transparent',
              }}
            >
              {/* Lớp fill chạy từ trái sang phải.
                  key theo isActive để animation chạy lại mỗi lần tab được chọn */}
              <span
                key={isActive ? 'on' : 'off'}
                aria-hidden="true"
                className={`tab-fill ${isActive ? 'is-active' : ''}`}
              />
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}