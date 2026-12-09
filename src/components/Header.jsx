// Header — sticky top navigation bar with responsive hamburger menu
// Props: brand (string) = logo alt text, nav (string[]) = link labels from content.json
import { useState, useRef } from 'react'

// Maps each nav label to its page anchor — driven by content.json nav array
const NAV_TARGETS = { Home: '#home', Features: '#features', About: '#about' }

export default function Header({ brand, nav }) {
  // Controls mobile drawer open/closed state
  const [isOpen, setIsOpen] = useState(false)
  // Ref kept on hamburger so focus returns to it after Escape closes the drawer (WCAG 2.1)
  const hamburgerRef = useRef(null)

  // WCAG keyboard requirement: Escape closes the mobile nav and returns focus to trigger
  function handleEscape(e) {
    if (e.key === 'Escape' && isOpen) {
      setIsOpen(false)
      hamburgerRef.current?.focus()
    }
  }

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-stroke">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">

        <a
          href="#home"
          className="flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green rounded"
        >
          <img src="/logo.svg" alt={brand} className="h-12 w-auto" />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {nav.map(label => (
            <a
              key={label}
              href={NAV_TARGETS[label] ?? '#'}
              className="text-ink font-medium hover:text-brand-green transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green rounded"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Hamburger button */}
        <button
          ref={hamburgerRef}
          className="lg:hidden flex flex-col justify-center gap-1.5 w-10 h-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green rounded"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen(prev => !prev)}
        >
          <span className={`block w-6 h-0.5 bg-ink origin-center transition-transform duration-200 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-opacity duration-200 ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink origin-center transition-transform duration-200 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile nav drawer */}
      <nav
        id="mobile-nav"
        aria-label="Main navigation"
        onKeyDown={handleEscape}
        className={`lg:hidden bg-white border-t border-stroke px-6 py-4 flex-col gap-4 ${isOpen ? 'flex' : 'hidden'}`}
      >
        {nav.map(label => (
          <a
            key={label}
            href={NAV_TARGETS[label] ?? '#'}
            className="text-ink font-semibold text-lg hover:text-brand-green transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green rounded"
            onClick={() => setIsOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
