/**
 * ServiceTabs – horizontal tab strip with keyboard navigation.
 * Syncs selected tab with URL hash.
 */
import { useEffect, useRef } from 'react'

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
      style={{ background: '#101010', borderBottom: '1px solid #2A2A2A' }}
    >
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
              className="relative shrink-0 px-5 py-4 font-display font-semibold text-xs tracking-widest uppercase transition-all duration-300 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]"
              style={{
                color: isActive ? '#fff' : '#A3A3A3',
                borderBottom: isActive ? '2px solid #D71920' : '2px solid transparent',
                background: isActive ? 'rgba(215,25,32,0.07)' : 'transparent',
              }}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
